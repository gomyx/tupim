// nixot: Prefix audit checks for UUIDs and IDs
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: nixot FILE");
    return 2;
  }
  return 0;
}
