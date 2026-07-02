import type {
  Reporter,
  FullConfig,
  Suite,
  TestCase,
  TestResult,
  FullResult,
} from '@playwright/test/reporter';

class SummaryReporter implements Reporter {
  private passed = 0;
  private failed = 0;
  private skipped = 0;
  private failedTests: string[] = [];

  onBegin(config: FullConfig, suite: Suite) {
    console.log(`\nTotal tests: ${suite.allTests().length}`);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    if (result.status === 'passed') {
      this.passed += 1;
      return;
    }

    if (result.status === 'skipped') {
      this.skipped += 1;
      return;
    }

    this.failed += 1;
    this.failedTests.push(test.title);
  }

  onEnd(result: FullResult) {
    console.log('\nCustom summary:');
    console.log(`Passed: ${this.passed}`);
    console.log(`Failed: ${this.failed}`);
    console.log(`Skipped: ${this.skipped}`);

    if (this.failedTests.length > 0) {
      console.log('Failed tests:');
      for (const testName of this.failedTests) {
        console.log(`- ${testName}`);
      }
    }

    console.log(`Overall status: ${result.status}`);
  }
}

export default SummaryReporter;
