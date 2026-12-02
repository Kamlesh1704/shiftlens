#!/usr/bin/env node
import { PACKAGE_NAME } from '@shiftlens/core';

// Placeholder until Phase 3 (build plan step 3.17) adds the real commands.
process.stderr.write(`shiftlens: no commands yet (core: ${PACKAGE_NAME}).\n`);
process.exitCode = 2;
