const { getDefaultConfig } = require('@expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Observa todo el monorepo (útil si luego importás paquetes compartidos)
config.watchFolders = [workspaceRoot];

// Fuerza paths de node_modules (evita duplicados y resoluciones raras)
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// No uses disableHierarchicalLookup a menos que sepas por qué
module.exports = config;
