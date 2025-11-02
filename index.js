/**
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 * @throws {Error} If ranges or threshold is invalid
 */
const mergeTimeRanges = (ranges, threshold) => {
  // Input validation
  if (!Array.isArray(ranges)) {
    throw new Error('ranges must be an array');
  }
  
  if (typeof threshold !== 'number' || threshold < 0 || !isFinite(threshold)) {
    throw new Error('threshold must be a non-negative finite number');
  }

  // Handle empty input
  if (ranges.length === 0) {
    return [];
  }

  // Validate each range
  const validatedRanges = ranges.map((range, index) => {
    if (!Array.isArray(range) || range.length !== 2) {
      throw new Error(`Range at index ${index} must be an array of [start, end]`);
    }
    
    const [start, end] = range;
    
    if (typeof start !== 'number' || typeof end !== 'number' || !isFinite(start) || !isFinite(end)) {
      throw new Error(`Range at index ${index} must contain finite numbers`);
    }
    
    if (start > end) {
      throw new Error(`Range at index ${index} has invalid range: start (${start}) must be <= end (${end})`);
    }
    
    return [start, end];
  });

  // Sort ranges by start time
  const sortedRanges = [...validatedRanges].sort((a, b) => a[0] - b[0]);

  // Initialize result with the first range
  const merged = [sortedRanges[0]];

  // Process each remaining range
  for (let i = 1; i < sortedRanges.length; i++) {
    const [currentStart, currentEnd] = sortedRanges[i];
    const [lastStart, lastEnd] = merged[merged.length - 1];

    // Calculate the gap between the last merged range and current range
    const gap = currentStart - lastEnd;


    if (gap <= threshold) {
      merged[merged.length - 1] = [lastStart, Math.max(lastEnd, currentEnd)];
    } else {
      merged.push([currentStart, currentEnd]);
    }
  }

  return merged;
};

module.exports = {
  mergeTimeRanges
};

