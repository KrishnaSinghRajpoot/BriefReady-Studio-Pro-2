
const SUPABASE_URL =
    "https://cnkwcbcpuycphxpftdid.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_J_DFZHg8b8w3HJtKgdSsgQ_yWjfLsdc";

(() => {

    "use strict";

    const $ = id => document.getElementById(id);

    let db = null;
    let user = null;
    let projects = [];
    let busy = false;

    // Display status messages

    function status(message, error = false) {

        $("status").textContent = message;

        $("status").classList.toggle(
            "error",
            error
        );

    }

    // Handle Supabase responses

    function check(response) {

        if (response.error) {
            throw response.error;
        }

        return response.data;

    }

    function ready() {

        if (!db || !user) {

            throw new Error(
                "Please sign in first."
            );

        }

    }

    // Button state management

    function syncButtons() {

        const selected = projects.find(
            p => p.id === $("pid").value
        );

        $("create").disabled =
            busy || Boolean($("pid").value);

        $("update").disabled =
            busy || !selected;

        $("invite").disabled =
            busy ||
            !selected ||
            selected.owner !== user?.id;

        [
            "login",
            "signup",
            "logout",
            "refresh",
            "newProject",
            "import",
            "analyse",
            "copyId"
        ].forEach(id => {

            $(id).disabled = busy;

        });

    }

    // Safe asynchronous actions

    async function run(action) {

        if (busy) return;

        busy = true;

        syncButtons();

        try {

            await action();

        } catch (error) {

            console.error(error);

            status(
                error.message || String(error),
                true
            );

        } finally {

            busy = false;

            syncButtons();

        }

    }

    // Reset project editor

    function clearEditor() {

        $("pid").value = "";

        $("project").value = "";

        $("request").value = "";

        $("member").value = "";

        $("result").textContent =
            "Your analysis will appear here.";

        renderProjects();

        syncButtons();

    }

    // Select an existing project

    function selectProject(project) {

        $("pid").value = project.id;

        $("project").value = project.name;

        $("request").value = project.request;

        $("member").value = "";

        $("result").textContent =
            "Select Analyse readiness to generate a new analysis.";

        renderProjects();

        syncButtons();

        status(
            "Opened project: " + project.name
        );

    }

    // Render the project sidebar

    function renderProjects() {

        const list = $("list");

        list.replaceChildren();

        if (!projects.length) {

            const message =
                document.createElement("p");

            message.textContent =
                "No cloud projects yet. Create your first project.";

            list.append(message);

            return;

        }

        projects.forEach(project => {

            const button =
                document.createElement("button");

            const name =
                document.createElement("div");

            const role =
                document.createElement("small");

            name.textContent = project.name;

            role.textContent =
                project.owner === user?.id
                    ? "Project owner"
                    : "Shared with you";

            button.append(name, role);

            if (
                project.id === $("pid").value
            ) {

                button.classList.add(
                    "selected"
                );

            }

            button.onclick = () => {

                if (!busy) {

                    selectProject(project);

                }

            };

            list.append(button);

        });

    }

    // Load accessible cloud projects

    async function refreshProjects(
        showMessage = true
    ) {

        ready();

        const currentUserId = user.id;

        const rows = check(

            await db
                .from("br_projects")
                .select("*")
                .order(
                    "updated_at",
                    { ascending: false }
                )

        );

        // Prevent displaying another account's data

        if (
            !user ||
            user.id !== currentUserId
        ) {

            return;

        }

        projects = rows || [];

        renderProjects();

        syncButtons();

        if (showMessage) {

            status(
                projects.length +
                " cloud project(s) available."
            );

        }

    }

    // Display the current login session

    function renderSession(session) {

        const previousId = user?.id;

        user = session?.user || null;

        if (previousId !== user?.id) {

            projects = [];

            clearEditor();

        }

        $("authPanel").hidden = Boolean(user);

        $("dashboard").hidden = !user;

        $("password").value = "";

        if (user) {

            $("accountEmail").textContent =
                user.email || "BriefReady user";

            $("accountId").textContent =
                user.id;

            status(
                "Connected to BriefReady Cloud."
            );

        } else {

            $("accountEmail").textContent = "";

            $("accountId").textContent = "";

            status(
                "Cloud connected. Sign in to continue."
            );

        }

        syncButtons();

    }

    // Automatic Supabase connection

    async function initialize() {

        try {

            if (!window.supabase) {

                throw new Error(
                    "Supabase library could not load. Check your internet connection."
                );

            }

            if (
                !SUPABASE_URL.startsWith("https://") ||
                !SUPABASE_KEY.startsWith("sb_publishable_")
            ) {

                throw new Error(
                    "Invalid Supabase configuration."
                );

            }

            db = window.supabase.createClient(

                SUPABASE_URL,

                SUPABASE_KEY,

                {

                    auth: {

                        persistSession: true,

                        autoRefreshToken: true,

                        detectSessionInUrl: true

                    }

                }

            );

            const sessionData = check(
                await db.auth.getSession()
            );

            renderSession(
                sessionData.session
            );

            // Automatically respond to login changes

            db.auth.onAuthStateChange(

                (event, session) => {

                    const previousId =
                        user?.id;

                    renderSession(session);

                    if (
                        user &&
                        previousId !== user.id
                    ) {

                        setTimeout(() => {

                            refreshProjects(false)
                                .catch(error => {

                                    status(
                                        error.message,
                                        true
                                    );

                                });

                        }, 0);

                    }

                }

            );

            if (user) {

                await refreshProjects(false);

            }

        } catch (error) {

            status(error.message, true);

        }

    }

    // Sign in

    $("authForm").addEventListener(

        "submit",

        event => {

            event.preventDefault();

            run(async () => {

                if (!db) {

                    throw new Error(
                        "Cloud connection unavailable."
                    );

                }

                const email =
                    $("email").value.trim();

                const password =
                    $("password").value;

                if (!email || !password) {

                    throw new Error(
                        "Enter your email and password."
                    );

                }

                const data = check(

                    await db.auth.signInWithPassword({

                        email,

                        password

                    })

                );

                renderSession(data.session);

                await refreshProjects(false);

                status(
                    "Signed in successfully. Welcome to your cloud workspace."
                );

            });

        }

    );

    // Create account

    $("signup").onclick = () => run(

        async () => {

            if (!db) {

                throw new Error(
                    "Cloud connection unavailable."
                );

            }

            const email =
                $("email").value.trim();

            const password =
                $("password").value;

            if (
                !email ||
                !$("email").checkValidity()
            ) {

                throw new Error(
                    "Enter a valid email address."
                );

            }

            if (password.length < 8) {

                throw new Error(
                    "Password must contain at least 8 characters."
                );

            }

            const data = check(

                await db.auth.signUp({

                    email,

                    password,

                    options: {

                        emailRedirectTo:
                            window.location.origin +
                            window.location.pathname

                    }

                })

            );

            if (data.session) {

                renderSession(data.session);

                await refreshProjects(false);

                status(
                    "Account created successfully."
                );

            } else {

                status(
                    "Registration submitted. Check your email to confirm your account."
                );

            }

        }

    );

    // Sign out

    $("logout").onclick = () => run(

        async () => {

            ready();

            check(
                await db.auth.signOut()
            );

            renderSession(null);

            $("email").value = "";

            status(
                "Signed out successfully."
            );

        }

    );

    // Copy account UUID

    $("copyId").onclick = () => run(

        async () => {

            ready();

            await navigator.clipboard.writeText(
                user.id
            );

            status(
                "Account ID copied to clipboard."
            );

        }

    );

    // Start a new project

    $("newProject").onclick = () => {

        if (busy) return;

        clearEditor();

        $("project").focus();

        status(
            "Ready to create a new cloud project."
        );

    };

    // Refresh cloud projects

    $("refresh").onclick = () => run(

        async () => {

            await refreshProjects(false);

            const selected = projects.find(
                p => p.id === $("pid").value
            );

            if (selected) {

                selectProject(selected);

            } else if ($("pid").value) {

                clearEditor();

            }

            status(
                "Cloud projects refreshed."
            );

        }

    );

    // Import existing local draft

    $("import").onclick = () => run(

        async () => {

            ready();

            const draft = JSON.parse(

                localStorage.getItem(
                    "briefready_studio_pro_draft"
                ) || "null"

            );

            if (!draft) {

                throw new Error(
                    "No local workspace draft found."
                );

            }

            clearEditor();

            $("project").value =
                draft.name || "";

            $("request").value =
                draft.request || "";

            status(
                "Local draft imported. Create a cloud project to save it."
            );

        }

    );

    // Validate project fields

    function getProjectData() {

        const name =
            $("project").value.trim();

        const request =
            $("request").value.trim();

        if (!name) {

            throw new Error(
                "Enter a project name."
            );

        }

        if (!request) {

            throw new Error(
                "Enter the client requirements."
            );

        }

        return {

            name,

            request

        };

    }

    // Create cloud project

    $("create").onclick = () => run(

        async () => {

            ready();

            const values = getProjectData();

            const project = check(

                await db
                    .from("br_projects")
                    .insert({

                        owner: user.id,

                        name: values.name,

                        request: values.request

                    })
                    .select()
                    .single()

            );

            await refreshProjects(false);

            selectProject(project);

            status(
                "Cloud project created successfully."
            );

        }

    );

    // Save shared project changes

    $("update").onclick = () => run(

        async () => {

            ready();

            const id = $("pid").value;

            if (!id) {

                throw new Error(
                    "Select a cloud project first."
                );

            }

            const values = getProjectData();

            const project = check(

                await db
                    .from("br_projects")
                    .update({

                        name: values.name,

                        request: values.request,

                        updated_at:
                            new Date().toISOString()

                    })
                    .eq("id", id)
                    .select()
                    .single()

            );

            await refreshProjects(false);

            selectProject(project);

            status(
                "Changes saved to the shared cloud project."
            );

        }

    );

    // Invite a collaborator

    $("invite").onclick = () => run(

        async () => {

            ready();

            const projectId =
                $("pid").value;

            const memberId =
                $("member").value.trim();

            const project = projects.find(

                p => p.id === projectId

            );

            if (!project) {

                throw new Error(
                    "Select a project first."
                );

            }

            if (project.owner !== user.id) {

                throw new Error(
                    "Only project owners can add collaborators."
                );

            }

            const uuidPattern =
                /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

            if (!uuidPattern.test(memberId)) {

                throw new Error(
                    "Enter a valid collaborator account ID."
                );

            }

            if (memberId === user.id) {

                throw new Error(
                    "You already own this project."
                );

            }

            const response = await db
                .from("br_members")
                .insert({

                    project_id: projectId,

                    user_id: memberId

                });

            if (
                response.error?.code === "23505"
            ) {

                throw new Error(
                    "This user is already a collaborator."
                );

            }

            check(response);

            $("member").value = "";

            status(
                "Collaborator added successfully. They can now access this project."
            );

        }

    );

    // BriefReady analysis engine

    $("analyse").onclick = () => run(

        async () => {

            ready();

            const values = getProjectData();

            if (
                typeof BriefEngine === "undefined"
            ) {

                throw new Error(
                    "BriefReady analysis engine could not load."
                );

            }

            const analysis =
                BriefEngine.analyse(
                    values.request
                );

            const brief =
                BriefEngine.generateBrief(

                    analysis,

                    values.name

                );

            $("result").textContent = brief;

            status(
                "Project readiness analysis completed."
            );

        }

    );

    // Start the cloud application

    initialize();

})();
