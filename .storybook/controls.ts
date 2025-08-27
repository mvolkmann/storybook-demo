function getArgTypesFromManifest(manifest: Manifest, componentName: string) {
  const module = manifest.modules.find((mod) =>
    mod.declarations.some((decl) => decl.tagName === componentName)
  );

  if (!module) return {};

  const declaration = module.declarations.find(
    (decl) => decl.tagName === componentName
  );

  if (!declaration) return {};

  const argTypes: Record<string, ArgType> = {};

  declaration.attributes.forEach((attr) => {
    argTypes[attr.name] = {
      control: { type: getControlType(attr.type.text) },
      description: attr.description,
      defaultValue: attr.default,
      options: getOptions(attr.type.text),
    };
  });

  return { argTypes };
}

function getControlType(type: string): string {
  if (type.includes("|")) {
    return "select";
  }
  switch (type) {
    case "string":
      return "text";
    case "number":
      return "number";
    case "boolean":
      return "boolean";
    default:
      return "text";
  }
}

function getOptions(type: string): string[] {
  if (type.includes("|")) {
    return type.split("|").map((option) => option.trim().replace(/"/g, ""));
  }
  return [];
}
