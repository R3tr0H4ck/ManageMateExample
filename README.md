# ManageMateExample

Small source repository used to test ManageMate repository discovery.

ManageMate should clone this repository, find the `.mm/` directory, and load the TypeScript pipeline plus its YAML stage-order metadata:

- `.mm/pipeline.ts`: the executable pipeline function.
- `.mm/stage-order.yaml`: stage order and timeout metadata.

The example application uses Node's built-in test runner, so it does not need external test dependencies.

## Local checks

```bash
npm test
npm run build
```
