/// <reference types="react-scripts" />

declare module "*.scss" {
  const content: { [key: string]: any };
  export default content;
}

declare module "*.png" {
  const value: string;
  export default value;
}
