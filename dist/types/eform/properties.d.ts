/**
 * Small, independently authored Java .properties reader for OSCAR eForm
 * packages. It handles the escaping and continuation rules used by OSCAR's
 * EFormExportZip without depending on OSCAR/CARLOS GPL source.
 */
export declare function parseJavaProperties(source: string): Record<string, string>;
