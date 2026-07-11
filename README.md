# ManageMateExample

Small source repository used to test ManageMate repository discovery.

ManageMate should clone this repository, find the `.mm/` directory, and load the TypeScript pipeline plus its YAML stage-order metadata:

- `.mm/pipeline.ts`: the executable pipeline function.
- `.mm/stage-order.yaml`: stage order and timeout metadata.

The compact `.mm/pipeline.yaml` example declares a downloadable artifact on `build-frontend`:

```yaml
Artifacts:
  - Name: build-manifest
    Path: dist/build-manifest.json
    RetentionDays: 14
```

`npm run build` creates that manifest. ManageMate collects it from the shared pipeline workspace, stores it, and exposes a Download button in the run dashboard.

The example application uses Node's built-in test runner, so it does not need external test dependencies.

## Local checks

```bash
npm test
npm run build
```
