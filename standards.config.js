module.exports = {
    projectName: "github-app-test",

    optOut: [
        {
            check: "api-tests",
            reason: "Flaky integration tests while the test database is migrated",
            issue: "https://github.com/Javi-Bassa/github-app-test/issues/1",
            until: "2027-03-31",
        },
        {
            check: "web-coverage",
            reason: "Coverage drops until the new screens get their tests",
            until: "2026-12-05",
        },
        {
            check: "dependency-audit",
            reason: "Waiting for an upstream fix of a transitive advisory",
            until: "2026-10-31",
        },
        {
            check: "lint",
            reason: "Legacy module kept as is",
        },
    ],
}
