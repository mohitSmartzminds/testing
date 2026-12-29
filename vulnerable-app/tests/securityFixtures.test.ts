/**
 * Non-executed test fixture specifications comparing vulnerable vs clean baselines.
 */
export interface SecurityFixtureCase {
  id: string;
  targetFile: string;
  isCleanBaseline: boolean;
}

export const FIXTURE_CASES: SecurityFixtureCase[] = [
  { id: "RG-APP-001", targetFile: "vulnerable-app/src/database/userRepository.ts", isCleanBaseline: false },
  { id: "RG-APP-013", targetFile: "vulnerable-app/src/file-handling/fileController.js", isCleanBaseline: false },
  { id: "CLEAN-001", targetFile: "vulnerable-app/src/clean-baseline/safeUserRepository.ts", isCleanBaseline: true },
  { id: "CLEAN-002", targetFile: "vulnerable-app/src/clean-baseline/safeAuthUtils.py", isCleanBaseline: true },
  { id: "CLEAN-003", targetFile: "vulnerable-app/src/clean-baseline/safeFileService.js", isCleanBaseline: true }
];
