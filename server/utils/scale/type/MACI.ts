export default {
  introversive: {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 3, 3, 1, 1, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2, 3, 2, 1, 3, 2, 1, 1, 2, 2, 2, 1, 2, 1, 1, 2],
        indexes: [1, 3, 12, 13, 15, 17, 32, 34, 35, 36, 38, 39, 47, 51, 61, 69, 80, 85, 91, 99, 100, 102, 115, 116, 118, 119, 132, 136, 141, 142, 147, 154],
      },
      { condition: false, weight: [2, 1, 1, 2, 2, 2, 1, 1, 1, 2, 1, 1], indexes: [2, 24, 56, 59, 70, 77, 86, 111, 143, 145, 146, 152] },
    ],
  },
  inhibited: {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 1, 2, 2, 2, 2, 3, 1, 2, 2, 3, 2, 2, 1, 3, 3, 1, 3, 1, 2, 1, 1, 2, 3, 2, 1],
        indexes: [13, 26, 31, 32, 35, 36, 38, 51, 64, 69, 71, 80, 84, 85, 87, 99, 100, 106, 116, 119, 127, 132, 140, 142, 153, 156],
      },
      { condition: false, weight: [2, 1, 2, 2, 1, 1, 2, 1, 2, 2, 2], indexes: [10, 18, 24, 59, 62, 68, 70, 77, 117, 143, 149] },
    ],
  },
  doleful: {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 3, 2, 2, 2, 3, 2, 1, 3, 2, 2, 1, 3, 2, 3, 2, 2, 2, 3, 1, 2, 3, 1, 1],
        indexes: [19, 20, 25, 42, 43, 47, 54, 63, 64, 79, 84, 85, 91, 95, 98, 107, 110, 118, 121, 140, 147, 153, 154, 158],
      },
    ],
  },
  submissive: {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [3, 2, 2, 2, 2, 2, 2, 3, 2, 1, 1, 2, 1, 2, 3, 3, 3, 3, 1, 1, 3], indexes: [1, 5, 6, 8, 9, 23, 29, 63, 71, 79, 81, 87, 93, 96, 102, 109, 113, 122, 130, 132, 151] },
      {
        condition: false,
        weight: [1, 1, 1, 1, 2, 2, 2, 1, 2, 1, 2, 1, 2, 1, 2, 2, 1, 1, 2, 2, 1, 1, 2, 1, 2, 1, 1],
        indexes: [3, 4, 10, 18, 21, 28, 41, 44, 52, 60, 68, 75, 78, 88, 92, 97, 101, 117, 128, 131, 147, 148, 150, 155, 157, 158, 160],
      },
    ],
  },
  dramatizing: {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [2, 3, 1, 1, 3, 3, 3, 1, 3, 2, 1, 2, 3, 1, 1, 1, 1], indexes: [10, 24, 28, 40, 56, 59, 70, 75, 77, 86, 92, 101, 103, 111, 135, 143, 148] },
      {
        condition: false,
        weight: [1, 1, 1, 2, 1, 2, 1, 2, 1, 1, 2, 1, 2, 1, 1, 2, 1, 1, 1, 2, 1, 1, 2, 1],
        indexes: [13, 19, 26, 31, 34, 35, 36, 38, 43, 47, 69, 84, 85, 87, 89, 99, 100, 106, 110, 119, 127, 132, 142, 153],
      },
    ],
  },
  egoistic: {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [1, 3, 2, 2, 1, 1, 3, 2, 1, 1, 1, 3, 1, 3, 2, 1, 1, 3, 1, 2, 3], indexes: [2, 7, 10, 24, 39, 41, 52, 56, 59, 68, 70, 86, 94, 101, 103, 104, 131, 135, 139, 145, 146] },
      { condition: false, weight: [1, 1, 1, 1, 1, 2, 1, 2, 2, 2, 1, 2, 1, 2, 1, 2, 2, 1], indexes: [1, 19, 20, 25, 26, 31, 34, 38, 63, 69, 71, 84, 91, 99, 115, 127, 140, 151] },
    ],
  },
  unruly: {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [2, 3, 2, 3, 2, 2, 1, 2, 3, 1, 2, 2, 3, 2, 3, 2, 2, 3, 1, 1, 2, 3, 2, 1, 1, 3],
        indexes: [18, 21, 28, 39, 41, 44, 52, 57, 58, 59, 68, 73, 76, 77, 92, 104, 111, 117, 120, 135, 143, 148, 149, 150, 152, 155],
      },
      { condition: false, weight: [2, 2, 2, 2, 2, 2, 1, 1, 2, 1, 1, 1, 2], indexes: [5, 8, 9, 15, 23, 45, 51, 84, 93, 96, 99, 116, 132] },
    ],
  },
  forceful: {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [1, 2, 3, 3, 2, 2, 1, 3, 3, 2, 2, 3, 3, 2, 2, 1, 3], indexes: [18, 21, 28, 41, 52, 60, 74, 78, 97, 104, 117, 128, 139, 148, 149, 152, 157] },
      { condition: false, weight: [2, 1, 1, 1, 2], indexes: [5, 9, 50, 71, 81] },
    ],
  },
  conforming: {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [1, 3, 2, 3, 1, 3, 3, 3, 3, 2, 3], indexes: [6, 9, 15, 23, 27, 50, 93, 96, 130, 145, 159] },
      {
        condition: false,
        weight: [1, 2, 1, 2, 1, 1, 2, 1, 2, 1, 2, 2, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 2, 2, 1],
        indexes: [4, 18, 19, 21, 28, 34, 42, 43, 53, 58, 73, 74, 76, 78, 90, 97, 100, 104, 107, 110, 117, 118, 133, 148, 149, 150, 154, 157],
      },
    ],
  },
  oppositional: {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [3, 1, 1, 2, 1, 3, 1, 1, 2, 2, 1, 1, 2, 1, 2, 3, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 3, 2, 3, 1, 1, 1, 3, 2, 1, 2, 2, 1],
        indexes: [4, 16, 18, 19, 22, 25, 28, 34, 37, 39, 41, 49, 54, 57, 66, 67, 70, 73, 78, 88, 90, 91, 95, 97, 105, 107, 110, 117, 118, 127, 128, 134, 136, 147, 148, 149, 157, 158],
      },
      { condition: false, weight: [1, 2, 1, 1, 2], indexes: [5, 23, 45, 96, 130] },
    ],
  },
  'self-demeaning': {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 3, 2, 1, 1, 1, 2, 1, 3, 1, 1, 3, 1, 1, 3, 2, 1, 3, 2, 2, 1, 3, 2, 2, 1, 1, 2, 1, 1, 1, 2, 2, 3, 1, 2, 1, 1, 2, 3],
        indexes: [18, 19, 20, 25, 26, 33, 34, 35, 46, 54, 64, 66, 71, 74, 80, 84, 88, 89, 99, 106, 107, 108, 110, 112, 118, 121, 127, 132, 133, 136, 137, 140, 141, 149, 151, 153, 156, 158, 160],
      },
      { condition: false, weight: [2, 1, 1, 1, 2], indexes: [2, 6, 10, 27, 68] },
    ],
  },
  'borderline-tendency': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2], indexes: [4, 18, 34, 44, 54, 63, 64, 78, 84, 88, 104, 107, 115, 117, 121, 141, 149, 153, 154] },
      { condition: false, weight: [2, 2], indexes: [2, 145] },
    ],
  },
  'identity-diffusion': {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 2, 1, 1, 1, 3, 1, 1, 2, 1, 2, 1, 1, 2, 1, 3, 2, 1, 2, 1, 1, 1, 1, 3, 2],
        indexes: [3, 12, 17, 20, 29, 34, 41, 42, 47, 49, 52, 66, 74, 88, 95, 115, 118, 120, 122, 134, 141, 146, 147, 154, 155],
      },
      { condition: false, weight: [3, 1, 1, 1, 1, 1, 3], indexes: [2, 9, 11, 70, 130, 135, 145] },
    ],
  },
  'self-devaluation': {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [2, 2, 1, 2, 3, 2, 2, 2, 3, 1, 2, 1, 1, 2, 2, 1, 3, 2, 2, 1, 2, 1, 1, 2, 1, 1, 1, 1, 1, 3, 3, 2, 2, 2],
        indexes: [4, 19, 20, 25, 26, 31, 35, 38, 41, 46, 47, 63, 69, 71, 80, 82, 84, 87, 99, 106, 107, 109, 110, 112, 115, 118, 119, 121, 125, 127, 140, 141, 151, 153],
      },
      { condition: false, weight: [2, 2, 2, 1], indexes: [10, 68, 131, 145] },
    ],
  },
  'body-disapproval': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [1, 1, 1, 2, 3, 2, 2, 2, 1, 3, 1, 1, 1, 2], indexes: [11, 14, 26, 29, 31, 48, 65, 99, 105, 112, 123, 124, 138, 144] },
      { condition: false, weight: [3, 3, 3], indexes: [10, 68, 131] },
    ],
  },
  'sexual-discomfort': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [1, 1, 1, 2, 1, 1, 3, 1, 1, 1, 3, 2, 2], indexes: [2, 5, 9, 14, 29, 31, 51, 72, 93, 99, 116, 129, 137] },
      {
        condition: false,
        weight: [1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 3, 2, 1, 3, 1, 2, 1, 1, 1, 3, 1, 2, 2, 2],
        indexes: [7, 19, 22, 24, 43, 52, 55, 57, 59, 61, 62, 76, 83, 94, 97, 118, 121, 131, 136, 143, 147, 150, 157, 160],
      },
    ],
  },
  'peer-insecurity': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [3, 2, 3, 1, 2, 1, 1, 3, 1, 1, 2, 3, 2], indexes: [13, 32, 35, 36, 38, 64, 66, 69, 85, 96, 106, 119, 142] },
      { condition: false, weight: [2, 1, 2, 1, 1, 2], indexes: [24, 58, 70, 74, 104, 148] },
    ],
  },
  'social-insensitivity': {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 1, 1, 1, 3, 2, 2, 3, 2, 1, 3, 2, 1, 1, 1, 2, 2, 2, 2, 2, 1, 1, 2],
        indexes: [10, 18, 21, 28, 37, 39, 41, 49, 52, 57, 60, 68, 78, 86, 94, 104, 111, 117, 128, 135, 143, 146, 157],
      },
      { condition: false, weight: [3, 1, 2, 1, 2, 1, 2, 1, 1, 1, 3, 2, 2, 2, 1, 1], indexes: [5, 14, 15, 20, 26, 38, 45, 51, 63, 71, 81, 84, 99, 127, 140, 153] },
    ],
  },
  'family-discord': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [1, 1, 1, 1, 3, 1, 2, 1, 1, 1, 3, 2, 2, 1, 1, 2, 2, 3], indexes: [18, 21, 22, 24, 53, 56, 64, 70, 74, 77, 83, 92, 95, 103, 135, 148, 149, 158] },
      { condition: false, weight: [3, 1, 1, 1, 1, 3, 1, 1, 2, 1], indexes: [6, 9, 13, 17, 23, 27, 35, 36, 96, 142] },
    ],
  },
  'childhood-abuse': {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [3, 1, 1, 1, 1, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1, 1, 3, 3, 1, 2],
        indexes: [14, 22, 25, 33, 34, 35, 40, 54, 63, 64, 72, 83, 90, 106, 110, 123, 125, 129, 137, 153, 158],
      },
      { condition: false, weight: [1, 1, 3], indexes: [6, 45, 55] },
    ],
  },
  'eating-dysfunctions': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [3, 1, 3, 1, 3, 3, 1, 3, 1, 3, 1, 3, 2, 3, 1, 3, 3], indexes: [11, 26, 29, 31, 33, 48, 63, 65, 71, 82, 84, 105, 112, 124, 127, 138, 144] },
      { condition: false, weight: [2, 2, 2], indexes: [10, 68, 131] },
    ],
  },
  'substance-abuse-proneness': {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 2, 2, 3, 3, 3, 1, 1, 2, 3, 2, 1, 1, 3, 1, 1, 3, 1, 1, 2, 2, 1, 3, 3, 1, 1, 1, 2, 3],
        indexes: [4, 18, 21, 22, 30, 40, 43, 44, 52, 57, 61, 73, 74, 75, 76, 78, 90, 92, 97, 104, 111, 117, 120, 134, 139, 141, 148, 150, 152],
      },
      { condition: false, weight: [1, 3, 2, 2, 1, 1], indexes: [5, 8, 9, 15, 23, 45] },
    ],
  },
  'delinquent-predisposition': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [1, 1, 2, 1, 1, 1, 3, 1, 1, 1, 1, 3, 2, 2, 3, 1, 1], indexes: [10, 12, 21, 28, 41, 68, 73, 76, 78, 92, 94, 111, 117, 148, 150, 152, 155] },
      { condition: false, weight: [1, 1, 3, 1, 1, 3, 1, 1, 1, 2, 1, 2, 2, 2, 2, 1, 1], indexes: [5, 8, 15, 26, 32, 45, 46, 65, 69, 71, 81, 84, 99, 106, 125, 127, 140] },
    ],
  },
  'impulsive-propensity': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [3, 1, 1, 3, 1, 1, 2, 3, 1, 1, 1, 3, 2, 1, 1, 1, 2, 3], indexes: [18, 19, 21, 44, 53, 68, 73, 74, 77, 86, 92, 104, 117, 131, 143, 146, 148, 149] },
      { condition: false, weight: [1, 1, 2, 1, 1, 1], indexes: [15, 17, 23, 27, 45, 99] },
    ],
  },
  'anxious-feelings': {
    type: 'single-weighted',
    count: 0,
    items: [
      { condition: true, weight: [1, 1, 3, 1, 3, 1, 2, 2, 3, 2, 1, 3, 3], indexes: [8, 15, 17, 23, 32, 45, 63, 71, 79, 99, 109, 132, 133] },
      {
        condition: false,
        weight: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1],
        indexes: [3, 18, 21, 39, 40, 41, 44, 49, 57, 58, 68, 73, 74, 75, 76, 78, 90, 92, 94, 97, 104, 111, 117, 120, 143, 148, 150, 152, 157],
      },
    ],
  },
  'depressive-affect': {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 1, 3, 2, 1, 2, 3, 1, 2, 2, 1, 2, 2, 2, 3, 1, 2, 2, 1, 1, 1, 3, 1, 1, 1, 2, 3, 2],
        indexes: [1, 15, 16, 26, 31, 42, 43, 45, 63, 64, 69, 71, 80, 84, 95, 98, 99, 106, 107, 112, 118, 125, 127, 133, 141, 142, 147, 153],
      },
      { condition: false, weight: [2, 1, 1, 2, 1], indexes: [10, 39, 77, 111, 131] },
    ],
  },
  'suicidal-tendency': {
    type: 'single-weighted',
    count: 0,
    items: [
      {
        condition: true,
        weight: [1, 2, 1, 2, 1, 1, 2, 3, 2, 1, 1, 3, 1, 2, 3, 1, 1, 3, 1, 1, 1, 1, 2, 3],
        indexes: [14, 16, 19, 25, 26, 34, 43, 54, 64, 84, 85, 88, 89, 95, 107, 110, 112, 123, 127, 129, 136, 140, 147, 156],
      },
      { condition: false, weight: 1, indexes: [55] },
    ],
  },
  desirability: {
    type: 'single-weighted',
    count: 0,
    items: [{ condition: true, weight: 1, indexes: [2, 5, 9, 10, 23, 24, 50, 70, 86, 93, 96, 101, 130, 131, 145, 146, 159] }],
  },
  debasement: {
    type: 'single-weighted',
    count: 0,
    items: [{ condition: true, weight: 1, indexes: [25, 34, 43, 64, 71, 79, 80, 84, 106, 112, 133, 140, 141, 147, 153, 154] }],
  },
  reliability: {
    type: 'single-weighted',
    count: 0,
    items: [{ condition: true, weight: 1, indexes: [114, 126] }],
  },
}