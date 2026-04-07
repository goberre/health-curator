/* eslint-disable */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// ANSI Color Codes
const RESET = "\x1b[0m";
const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const YELLOW = "\x1b[33m";
const CYAN = "\x1b[36m";
const BOLD = "\x1b[1m";

const REPORT_FILE = path.join(__dirname, '..', 'repair-report.md');

function log(message) {
    console.log(message);
}

function generateReport(fixes, errors) {
    const timestamp = new Date().toISOString();
    let content = `# 🩺 Dr. Curator Repair Report\n`;
    content += `**Date:** ${timestamp}\n\n`;

    content += `## 🛠️ Auto-Fix Summary\n`;
    if (fixes.length > 0) {
        content += `The following actions were taken to fix issues:\n`;
        fixes.forEach(f => content += `- ${f}\n`);
    } else {
        content += `No automatic fixes were needed or possible.\n`;
    }

    content += `\n## 🚨 Remaining Errors\n`;
    if (errors.length > 0) {
        content += `The following errors could not be automatically fixed and require human intervention:\n\n`;
        errors.forEach(e => {
            content += `### ${e.step}\n`;
            content += "```\n" + e.output + "\n```\n";
        });
    } else {
        content += `No remaining errors! System is healthy.\n`;
    }

    fs.writeFileSync(REPORT_FILE, content);
}

function runCommand(command) {
    try {
        execSync(command, { stdio: 'pipe', encoding: 'utf-8' });
        return { success: true, output: "" };
    } catch (error) {
        return { success: false, output: error.stdout + '\n' + error.stderr };
    }
}

function main() {
    log(`\n${BOLD}🩺 Dr. Curator AI Doctor (Self-Healing Mode)${RESET}\n`);

    const fixes = [];
    const errors = [];

    // Step 1: Auto-Fix First
    log(`${CYAN}${BOLD}[1/3] 💉 자가 치료 중 (Auto-Fix Next.js Lint)... ⏳${RESET}`);
    const lintFix = runCommand("npm run lint -- --fix");

    // We check if lint had to fix things. 
    // Usually if safe fixes are applied, it exits 0. If remaining errors, exits 1.
    // If it was just style fixes, it might pass now.

    if (lintFix.success) {
        log(`${GREEN}${BOLD}   ✅ 기본 치료 완료 (No critical lint errors matched)${RESET}`);
        // We can't easily know if it fixed something without comparing files, 
        // but we assume it tried.
        fixes.push("Ran 'npm run lint -- --fix'. No remaining lint errors.");
    } else {
        log(`${YELLOW}${BOLD}   ⚠️ 치료 후에도 잔류 증상 발견 (Lint errors remain or fixed partially)${RESET}`);
        fixes.push("Ran 'npm run lint -- --fix'. Some issues may have been fixed, but errors persist.");
        // We don't add to 'errors' yet because we want to see if `tsc` or `build` catches them more specifically,
        // or we can add it now.
        // Let's add it to errors for the report.
        errors.push({ step: "Linting (after fix attempt)", output: lintFix.output });
    }

    // Step 2: Post-Fix Validation (Type Check)
    log(`${CYAN}${BOLD}[2/3] 🔍 정밀 검사 중 (Type Check)... ⏳${RESET}`);
    const typeCheck = runCommand("npx tsc --noEmit");
    if (typeCheck.success) {
        log(`${GREEN}${BOLD}   ✅ 타입 이상 없음${RESET}`);
    } else {
        log(`${RED}${BOLD}   ❌ 타입 오류 발견${RESET}`);
        errors.push({ step: "Type Checking", output: typeCheck.output });
    }

    // Step 3: Build Simulation
    log(`${CYAN}${BOLD}[3/3] 🏗️ 최종 시뮬레이션 (Build)... ⏳${RESET}`);
    const buildCheck = runCommand("npm run build");
    if (buildCheck.success) {
        log(`${GREEN}${BOLD}   ✅ 빌드 정상${RESET}`);
    } else {
        log(`${RED}${BOLD}   ❌ 빌드 실패${RESET}`);
        errors.push({ step: "Build Simulation", output: buildCheck.output });
    }

    // Final Report
    generateReport(fixes, errors);

    log(`\n==================================================`);
    if (errors.length === 0) {
        log(`${GREEN}${BOLD}✨ 수리 완료! 이제 정상입니다 ✅${RESET}`);
        log(`모든 테스트를 통과했습니다. 자세한 내용은 repair-report.md를 확인하세요.`);
    } else {
        log(`${RED}${BOLD}❌ 자동 수정으로 해결되지 않는 심각한 오류가 남았습니다.${RESET}`);
        log(`${YELLOW}이건 사람 손이 필요합니다 ✋${RESET}`);
        log(`👉 자세한 원인은 ${BOLD}repair-report.md${RESET} 파일을 확인하세요.`);
        process.exit(1);
    }
}

main();
