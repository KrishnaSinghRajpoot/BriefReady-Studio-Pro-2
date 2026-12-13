const assert = require("node:assert/strict");
const engine = require("./engine.js");

let passed = 0;
let failed = 0;

function test(name, callback) {
    try {
        callback();
        console.log("PASS:", name);
        passed++;
    } catch (error) {
        console.log("FAIL:", name);
        console.log(error.message);
        failed++;
    }
}

function contains(items, name) {
    return items.some(item => item.name === name);
}

test("Detect explicit website requirement", () => {
    const result = engine.analyse(
        "I need a website with a homepage."
    );

    assert(
        contains(result.confirmed, "Website development")
    );

    assert(
        contains(result.confirmed, "Homepage")
    );
});

test("Detect optional payments", () => {
    const result = engine.analyse(
        "Maybe add online payments later."
    );

    assert(
        contains(result.unclear, "Payment integration")
    );

    assert(
        !contains(result.confirmed, "Payment integration")
    );
});

test("Detect excluded login", () => {
    const result = engine.analyse(
        "We do not need customer login."
    );

    assert(
        contains(result.excluded, "User authentication")
    );

    assert(
        !contains(result.confirmed, "User authentication")
    );
});

test("Detect conflicting feature requests", () => {
    const result = engine.analyse(
        "We need customer login. We do not need customer login."
    );

    assert(result.conflicts.length > 0);

    assert(
        !contains(result.confirmed, "User authentication")
    );
});

test("Detect multiple budget mentions", () => {
    const result = engine.analyse(
        "Budget is ₹20,000. Budget is ₹40,000."
    );

    assert.equal(result.budgets.length, 2);

    assert(
        contains(result.conflicts, "Multiple budget amounts")
    );
});

test("Detect multiple delivery deadlines", () => {
    const result = engine.analyse(
        "Complete within 7 days. Deliver within 4 weeks."
    );

    assert.equal(result.deadlines.length, 2);

    assert(
        contains(result.conflicts, "Multiple delivery deadlines")
    );
});

test("Detect budget range", () => {
    const result = engine.analyse(
        "The project budget is ₹20,000 to ₹30,000."
    );

    assert.equal(result.budgets.length, 1);
});

test("Detect missing budget", () => {
    const result = engine.analyse(
        "We need a website."
    );

    assert(
        contains(result.missing, "Project budget")
    );
});

test("Detect missing deadline", () => {
    const result = engine.analyse(
        "We need a website."
    );

    assert(
        contains(result.missing, "Delivery deadline")
    );
});

test("Detect vague visual expectations", () => {
    const result = engine.analyse(
        "We need a modern and premium website."
    );

    assert(contains(result.unclear, "modern"));
    assert(contains(result.unclear, "premium"));
});

test("Verify every confirmed source quote", () => {
    const text =
        "I need a website. Include a contact form and homepage.";

    const result = engine.analyse(text);

    result.confirmed.forEach(item => {
        assert(text.includes(item.evidence));
        assert(item.evidence.includes(item.term));
    });
});

test("Do not confirm a question as a requirement", () => {
    const result = engine.analyse(
        "Should we add customer login?"
    );

    assert(
        !contains(result.confirmed, "User authentication")
    );
});

test("Prioritise critical questions", () => {
    const result = engine.analyse(
        "We need a modern website ASAP."
    );

    assert.equal(
        result.questions[0].priority,
        "critical"
    );
});

test("Avoid duplicate questions", () => {
    const result = engine.analyse(
        "We need a modern, premium and attractive website."
    );

    const questions = result.questions.map(
        item => item.text
    );

    assert.equal(
        questions.length,
        new Set(questions).size
    );
});

test("Detect design project category", () => {
    const result = engine.analyse(
        "We need logo design for our business."
    );

    assert.equal(
        result.projectType,
        "Design project"
    );
});

test("Detect content ownership", () => {
    const result = engine.analyse(
        "The client will provide content and images."
    );

    assert(
        !contains(result.missing, "Content ownership")
    );
});

test("Handle empty input without crashing", () => {
    const result = engine.analyse("");

    assert.equal(result.confirmed.length, 0);
});

test("Generate editable project brief", () => {
    const result = engine.analyse(
        "I need a website with a homepage."
    );

    const brief = engine.generateBrief(
        result,
        "Demo project"
    );

    assert(brief.includes("Demo project"));
    assert(brief.includes("[ ] Homepage"));
    assert(brief.includes("Pending human review"));
});

// Round 3 regression tests

const base =
    "We need a website with a contact form.";

const reply =
    "Budget is ₹25,000. Deliver within 3 weeks.";

const comparison = engine.analyseReply(base, reply);

test("Six readiness dimensions", () => {
    assert.equal(
        engine.readiness(comparison.after)
            .dimensions.length,
        6
    );
});

test("Readiness weights total 100", () => {
    assert.equal(
        engine.readiness(comparison.after)
            .dimensions.reduce(
                (sum, item) => sum + item.weight,
                0
            ),
        100
    );
});

test("Missing budget cap", () => {
    assert.ok(comparison.beforeScore <= 79);
});

test("Clarification improves score", () => {
    assert.ok(
        comparison.afterScore >
        comparison.beforeScore
    );
});

test("Budget resolved", () => {
    assert.ok(
        comparison.resolved.some(
            x => x.name === "Project budget"
        )
    );
});

test("Deadline resolved", () => {
    assert.ok(
        comparison.resolved.some(
            x => x.name === "Delivery deadline"
        )
    );
});

test("Source preserved", () => {
    assert.ok(
        comparison.combined.startsWith(base)
    );
});

test("Conflicting budgets capped", () => {
    const result = engine.analyse(
        base +
        " Budget is ₹25,000. Budget is ₹40,000."
    );

    assert.ok(
        engine.readiness(result).score <= 69
    );
});

test("Blank reply rejected", () => {
    assert.throws(
        () => engine.analyseReply(base, " ")
    );
});

test("Long reply rejected", () => {
    assert.throws(
        () => engine.analyseReply(
            base,
            "x".repeat(5001)
        )
    );
});

test("Markdown preserves reviewed brief", () => {
    assert.ok(
        engine.markdown(
            comparison.after,
            "Demo",
            "Reviewed text"
        ).includes("Reviewed text")
    );
});

test("Client message includes project name", () => {
    assert.ok(
        engine.clientMessage(
            comparison.after,
            "Demo"
        ).includes("Demo")
    );
});

// Studio Pro deadline regression tests

const studioBase =
    "I need a website. Budget is ₹25,000. Deliver within 3 weeks.";

const deadlineReplies = [
    "Deliver in 3 weeks.",
    "Deliver within 21 days.",
    "Post-launch support is required for 30 days.",
    "Maintenance will be provided within 30 days."
];

for (const reply of deadlineReplies) {
    test("No false deadline conflict: " + reply, () => {
        const result = engine.analyseReply(
            studioBase,
            reply
        );

        assert.ok(
            !result.after.conflicts.some(
                x => /deadline/i.test(x.name)
            )
        );
    });
}

test("Distinct delivery deadlines remain flagged", () => {
    const result = engine.analyseReply(
        studioBase,
        "Deliver within 4 weeks."
    );

    assert.ok(
        result.after.conflicts.some(
            x => /deadline/i.test(x.name)
        )
    );
});

// Phase 2 intelligence upgrade tests

test("Written four weeks", () => {
    assert.deepEqual(
        engine.analyse(
            "Delivery deadline is four weeks."
        ).deadlines,
        ["deadline is four weeks"]
    );
});

test("Written six weeks", () => {
    assert.deepEqual(
        engine.analyse(
            "Deliver within six weeks."
        ).deadlines,
        ["within six weeks"]
    );
});

test("Equivalent written and numeric durations", () => {
    const result = engine.analyse(
        "Deliver within four weeks. Deliver within 28 days."
    );

    assert.ok(
        !result.conflicts.some(
            x => /deadline/i.test(x.name)
        )
    );
});

test("Different written durations", () => {
    const result = engine.analyse(
        "Deliver within four weeks. Deliver within six weeks."
    );

    assert.ok(
        result.conflicts.some(
            x => /deadline/i.test(x.name)
        )
    );
});

test("Support duration excluded", () => {
    const result = engine.analyse(
        "Deliver within 3 weeks. Post-launch support is required for 30 days."
    );

    assert.deepEqual(
        result.deadlines,
        ["within 3 weeks"]
    );
});

test("Mobile application category", () => {
    const result = engine.analyse(
        "We need a mobile application with user authentication."
    );

    assert.equal(
        result.projectType,
        "Mobile application"
    );
});

test("Commerce clarification", () => {
    const result = engine.analyse(
        "We need an e-commerce website."
    );

    assert.ok(
        result.questions.some(
            q => /fulfilled/.test(q.text)
        )
    );
});

test("Both conflict quotes in brief", () => {
    const result = engine.analyse(
        "We need customer login. We do not need customer login."
    );

    const brief = engine.generateBrief(result);

    assert.ok(
        brief.includes(
            'Opposing evidence: "We do not need customer login."'
        )
    );
});

// Final testing summary

console.log("\n================================");
console.log("BRIEFREADY STUDIO PRO 2.0");
console.log("ENGINE REGRESSION TESTS");
console.log("================================");
console.log("Passed:", passed);
console.log("Failed:", failed);
console.log("Total:", passed + failed);
console.log("================================");

if (failed === 0) {
    console.log("ALL TESTS PASSED");
} else {
    console.log("SOME TESTS FAILED");
    process.exitCode = 1;
}