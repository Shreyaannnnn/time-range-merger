/**
 * Test file for mergeTimeRanges function
 * Run with: node test.js
 */

const { mergeTimeRanges } = require('./index.js');

// Test helper function
function test(name, ranges, threshold, expected) {
  try {
    const result = mergeTimeRanges(ranges, threshold);
    const passed = JSON.stringify(result) === JSON.stringify(expected);
    
    console.log(`${passed ? '✓' : '✗'} ${name}`);
    if (!passed) {
      console.log('  Expected:', JSON.stringify(expected));
      console.log('  Got:     ', JSON.stringify(result));
    }
    return passed;
  } catch (error) {
    console.log(`✗ ${name}`);
    console.log('  Error:', error.message);
    return false;
  }
}

console.log('Running tests...\n');

// Example 1
test(
  'Example 1',
  [
    [1000, 2000],
    [2500, 4000],
    [3900, 4100],
    [8000, 9000],
    [9050, 9500]
  ],
  200,
  [
    [1000, 2000],
    [2500, 4100],
    [8000, 9500]
  ]
);

// Example 2
test(
  'Example 2',
  [
    [0, 10],
    [15, 20],
    [25, 30]
  ],
  4,
  [
    [0, 10],
    [15, 20],
    [25, 30]
  ]
);

// Example 3
test(
  'Example 3',
  [
    [0, 10],
    [12, 15],
    [17, 25],
    [27, 35]
  ],
  3,
  [
    [0, 35]
  ]
);

// Additional edge cases
test('Empty input', [], 100, []);
test('Single range', [[100, 200]], 50, [[100, 200]]);
test('Overlapping ranges', [[0, 10], [5, 15]], 0, [[0, 15]]);
test('Touching ranges', [[0, 10], [10, 20]], 0, [[0, 20]]);
test('Zero threshold - no merging', [[0, 10], [15, 20]], 0, [[0, 10], [15, 20]]);
test('Large threshold - merge all', [[0, 10], [100, 200]], 200, [[0, 200]]);

console.log('\nTests completed!');

