export const resultsTabs = [
  {
    id: 'rmot26',
    label: 'RMOT26 Benchmark',
    captionTitle: 'Table 1: Main results on the RMOT26 benchmark.',
    captionBody:
      'Higher is better for MCP and MOTP, while lower is better for CLE and NDE.',
  },
  {
    id: 'mot',
    label: 'MOT17 & DanceTrack',
    captionTitle: 'Table 2: Comparison with traditional MOT methods.',
    captionBody: 'QTrack improves HOTA and MOTP while maintaining competitive MOTA.',
  },
];

export const rmot26Columns = [
  'Model Name',
  'Params',
  'MCP ↑',
  'MOTP ↑',
  'CLE (px) ↓',
  'NDE ↓',
];

export const motColumns = ['Model', 'MOTA', 'MOTP', 'HOTA', 'MCP'];

export const rmot26Groups = [
  {
    header: 'Open-Source Models',
    className: 'opensource-header',
    rows: [
      {
        cells: [
          { text: 'Qwen2.5-VL-Instruct' },
          { text: '7B' },
          { text: '0.24' },
          { text: '0.48' },
          { text: '289.2' },
          { text: '2.07' },
        ],
      },
      {
        cells: [
          { text: 'Qwen3-VL-Instruct' },
          { text: '8B' },
          { text: '0.25', className: 'underline-val' },
          { text: '0.64' },
          { text: '96.0' },
          { text: '0.97' },
        ],
      },
      {
        cells: [
          { text: 'Gemma 3' },
          { text: '27B' },
          { text: '0.24' },
          { text: '0.56' },
          { text: '58.4', className: 'underline-val' },
          { text: '0.88' },
        ],
      },
      {
        cells: [
          { text: 'Gemma 3' },
          { text: '12B' },
          { text: '0.18' },
          { text: '0.73', className: 'underline-val' },
          { text: '172.9' },
          { text: '0.95' },
        ],
      },
      {
        cells: [
          { text: 'Llama 3.2 Vision-Instruct' },
          { text: '11B' },
          { text: '0.19' },
          { text: '0.15' },
          { text: '552.1' },
          { text: '2.67' },
        ],
      },
      {
        cells: [
          { text: 'DeepSeek' },
          { text: '16B' },
          { text: '0.11' },
          { text: '0.27' },
          { text: '989.13' },
          { text: '4.7' },
        ],
      },
      {
        cells: [
          { text: 'Mistral-3-Instruct' },
          { text: '8B' },
          { text: '0.15' },
          { text: '0.54' },
          { text: '225.3' },
          { text: '0.98' },
        ],
      },
    ],
  },
  {
    header: 'Reasoning Models',
    className: 'reasoning-header',
    rows: [
      {
        cells: [
          { text: 'VisionReasoner' },
          { text: '7B' },
          { text: '0.23' },
          { text: '0.24' },
          { text: '428.9' },
          { text: '2.24' },
        ],
      },
      {
        cells: [
          { text: 'VisionReasoner' },
          { text: '3B' },
          { text: '0.21' },
          { text: '0.44' },
          { text: '416.58' },
          { text: '2.32' },
        ],
      },
      {
        cells: [
          { text: 'Migician' },
          { text: '7B' },
          { text: '0.25', className: 'underline-val' },
          { text: '0.22' },
          { text: '658.39' },
          { text: '3.28' },
        ],
      },
      {
        cells: [
          { text: 'InternVL' },
          { text: '8B' },
          { text: '0.21' },
          { text: '0.66' },
          { text: '117.44' },
          { text: '0.64' },
        ],
      },
    ],
  },
  {
    header: 'Closed-Source Models',
    className: 'closed-header',
    rows: [
      {
        cells: [
          { text: 'gpt-4o-mini' },
          { text: '—' },
          { text: '0.20' },
          { text: '0.57' },
          { text: '130.48' },
          { text: '0.67' },
        ],
      },
      {
        cells: [
          { text: 'gpt-5.2' },
          { text: '—' },
          { text: '0.25', className: 'underline-val' },
          { text: '0.61' },
          { text: '94.2' },
          { text: '0.55', className: 'underline-val' },
        ],
      },
    ],
  },
];

export const rmot26OursRow = {
  className: 'ours-row',
  cells: [
    { text: 'QTrack (Ours)', bold: true },
    { text: '3B', bold: true },
    { text: '0.30', bold: true },
    { text: '0.75', bold: true },
    { text: '44.61', bold: true },
    { text: '0.39', bold: true },
  ],
};

export const motSubtables = [
  {
    title: 'MOT17 Dataset',
    rows: [
      {
        cells: [
          { text: 'MOTR' },
          { text: '0.61' },
          { text: '0.81' },
          { text: '0.22' },
          { text: '0.44', className: 'underline-val' },
        ],
      },
      {
        cells: [
          { text: 'BoostTrack++' },
          { text: '0.63' },
          { text: '0.76' },
          { text: '0.38' },
          { text: '0.44', bold: true },
        ],
      },
      {
        cells: [
          { text: 'TrackTrack' },
          { text: '0.75', bold: true },
          { text: '0.50' },
          { text: '0.23' },
          { text: '0.29' },
        ],
      },
      {
        cells: [
          { text: 'VisionReasoner' },
          { text: '0.64' },
          { text: '0.86', className: 'underline-val' },
          { text: '0.60', className: 'underline-val' },
          { text: '0.21' },
        ],
      },
      {
        className: 'ours-row',
        cells: [
          { text: 'QTrack', bold: true },
          { text: '0.69', className: 'underline-val' },
          { text: '0.87', bold: true },
          { text: '0.69', bold: true },
          { text: '0.26' },
        ],
      },
    ],
  },
  {
    title: 'DanceTrack Dataset',
    rows: [
      {
        cells: [
          { text: 'MOTR' },
          { text: '0.42' },
          { text: '0.70' },
          { text: '0.35' },
          { text: '0.51' },
        ],
      },
      {
        cells: [
          { text: 'MOTRv2' },
          { text: '0.49' },
          { text: '0.73' },
          { text: '0.37' },
          { text: '0.52', className: 'underline-val' },
        ],
      },
      {
        cells: [
          { text: 'TrackTrack' },
          { text: '0.36' },
          { text: '0.73' },
          { text: '0.40' },
          { text: '0.55', bold: true },
        ],
      },
      {
        cells: [
          { text: 'VisionReasoner' },
          { text: '0.59', className: 'underline-val' },
          { text: '0.85', className: 'underline-val' },
          { text: '0.61', className: 'underline-val' },
          { text: '0.26' },
        ],
      },
      {
        className: 'ours-row',
        cells: [
          { text: 'QTrack', bold: true },
          { text: '0.63', bold: true },
          { text: '0.83', bold: true },
          { text: '0.66', bold: true },
          { text: '0.35' },
        ],
      },
    ],
  },
];
