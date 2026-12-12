import pobConfig from "@pob/eslint-config";

export default [
  ...pobConfig.configs.node,
  ...pobConfig.configs.vscodeExtension,
  ...pobConfig.configs.toolsProject,
  {
    // sample files the screenshots open, not code of this repository
    ignores: ["examples/"],
  },
];
