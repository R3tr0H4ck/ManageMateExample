export default function pipeline() {
  return {
    schemaVersion: "mm.flow/v1",
    name: "test-and-package",
    app: {
      repository: "https://github.com/R3tr0H4ck/ManageMateExample.git",
      language: "javascript",
      buildCommand: "npm run build",
      testCommand: "npm test",
      artifactType: "directory"
    },
    environments: {
      dev: {
        connector: {
          type: "http",
          target: "https://dev.example.invalid/managemate-example/deploy"
        },
        approvals: "none",
        retentionDays: 7
      },
      prod: {
        connector: {
          type: "http",
          target: "https://prod.example.invalid/managemate-example/deploy"
        },
        approvals: "manual",
        retentionDays: 30
      }
    },
    actions: [
      { id: "checkout", type: "git.clone", with: { depth: 1 } },
      { id: "test", type: "shell.run", needs: ["checkout"], with: { command: "npm test" } },
      { id: "build", type: "shell.run", needs: ["test"], with: { command: "npm run build" } },
      {
        id: "upload_dist",
        type: "artifact.upload",
        needs: ["build"],
        with: { path: "dist", name: "managemate-example-dist" }
      }
    ]
  };
}

