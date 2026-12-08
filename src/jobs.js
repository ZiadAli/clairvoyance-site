// Job listings shown on /careers.
// To add, remove or reorder roles, edit this list. Each role gets its own page at /careers/<slug>.
//
// Each section's `body` is a list of blocks:
//   'plain string'          → a paragraph
//   { h3: 'Required' }      → a small subheading
//   { ul: ['a', 'b'] }      → a bulleted list

const ABOUT = {
  heading: 'About Clairvoyance',
  body: [
    'Clairvoyance is building wearable sensors to measure the human body’s magnetic fields.',
    'Biomagnetic sensing is one of the world’s most powerful non-invasive modalities, routinely capturing richer information than electrical/optical/ultrasound sensing. It’s also the most challenging, currently requiring massive machines and magnetically-shielded rooms. Clairvoyance’s technology is bringing biomagnetic sensing out of the lab and onto a single, unshielded chip, to power the next generation of consumer wearables, BCIs, and medical devices.',
    'Clairvoyance was spun out of research at Stanford University and founded by a Stanford PhD and Stanford professor. We are venture-backed by General Catalyst and Pear VC and are developing patented technology at the intersection of magnetic sensing, semiconductor devices, and MEMS.',
  ],
}

export const jobs = [
  {
    slug: 'founding-machine-learning-engineer',
    title: 'Founding Machine Learning Engineer',
    location: 'South Bay Area',
    sections: [
      ABOUT,
      {
        heading: 'The Role',
        body: [
          'You will build and lead the development of the first foundation models for wearable biomagnetic signals.',
          'You will own our machine learning research and development, including data infrastructure, preprocessing, model architecture, training, and evaluation. You will also help design recording experiments, working with our technical team to collect the data needed to build models that generalize across people, tasks, and recording conditions.',
          'You will work directly with the CEO and Chief Scientist and have substantial influence over the company’s research direction and technical trajectory. This is a hands-on, interdisciplinary role combining machine learning, signal processing, and experimental research.',
          'We offer competitive salary and meaningful early-stage equity ownership.',
        ],
      },
      {
        heading: 'What You’ll Do',
        body: [
          {
            ul: [
              'Design, implement, and train models that learn transferable representations from biomagnetic time-series data.',
              'Develop and evaluate new model architectures, training objectives, and transfer-learning approaches.',
              'Help design recording experiments, build data infrastructure, and guide data collection priorities based on model needs and experimental findings.',
              'Establish rigorous evaluation methods to assess generalization across participants, sessions, tasks, and sensor configurations.',
              'Define the ML research roadmap and work closely with the hardware team to connect model development with sensor capabilities and product goals.',
            ],
          },
        ],
      },
      {
        heading: 'What We’re Looking For',
        body: [
          { h3: 'Required' },
          {
            ul: [
              'Hands-on experience designing, implementing, and training transformer or foundation model architectures from scratch.',
              'Strong machine learning fundamentals, including deep learning, transfer learning, and optimization.',
              'Ability to independently develop, debug, and evaluate models, with strong Python skills and proficiency in modern deep learning frameworks.',
              'Experience building data processing and training pipelines.',
              'Ability to lead open-ended research and translate findings into practical technical decisions.',
            ],
          },
          { h3: 'Preferred' },
          {
            ul: [
              'Experience with self-supervised learning and representation learning for time-series data.',
              'Experience modeling EEG, MEG, or other physiological signals.',
              'Working knowledge of signal-processing theory and techniques, including sampling, filtering, spectral analysis, and noise characterization.',
              'Experience handling noisy, multichannel data and adapting models across datasets, participants, or measurement systems.',
              'Experience contributing to experimental design or collecting data from physical sensing systems.',
              'Master’s or PhD in Computer Science, Electrical Engineering, Applied Mathematics, Computational Neuroscience, or a closely related field.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'machine-learning-intern',
    title: 'Machine Learning Intern',
    location: 'South Bay Area',
    // Extra questions shown on this role's application form, right after the resume upload.
    // type 'choice' = pick one option; otherwise a written answer (optionally with maxWords).
    // Each `name` must also be listed in public/__forms.html so Netlify stores it.
    questions: [
      {
        name: 'start_date',
        label: 'When can you start?',
        type: 'choice',
        options: ['Winter 2027', 'Spring 2027', 'Summer 2027'],
        required: true,
      },
      {
        name: 'ml_project',
        label:
          'Tell us about a machine learning project you designed and implemented outside of coursework or graduate research. Briefly describe the problem you were aiming to solve, your design approach, and the results.',
        maxWords: 100,
        required: true,
      },
    ],
    sections: [
      ABOUT,
      {
        heading: 'The Role',
        body: [
          'You will contribute to the development of the first foundation models for wearable biomagnetic signals.',
          'You will work on core machine learning research and development projects, involving data collection, data infrastructure, preprocessing, model architecture, training, and evaluation.',
          'You will work directly with the founding team in a fast-paced environment at the frontier of health sensing. This is a hands-on, interdisciplinary role combining machine learning, signal processing, and experimental research.',
          'This is a rolling internship with a preferred start date in Winter 2027.',
        ],
      },
      {
        heading: 'What You’ll Do',
        body: [
          {
            ul: [
              'Design, implement, and train models that learn transferable representations from biomagnetic time-series data.',
              'Develop and evaluate new model architectures, training objectives, and transfer-learning approaches.',
              'Help design and conduct recording experiments.',
            ],
          },
        ],
      },
      {
        heading: 'What We’re Looking For',
        body: [
          { h3: 'Required' },
          {
            ul: [
              'Strong machine learning fundamentals, including deep learning, optimization, and statistical evaluation.',
              'Hands-on experience designing and implementing neural network and transformer architectures and applying transfer learning.',
              'Ability to independently develop, debug, and evaluate models, with strong Python skills and proficiency in modern deep learning frameworks.',
              'Interest in working closely with experimentalists and hardware engineers to shape data collection and model development.',
            ],
          },
          { h3: 'Preferred' },
          {
            ul: [
              'Experience building and training foundation models from scratch.',
              'Experience with self-supervised learning and representation learning for time-series data.',
              'Experience modeling EEG, MEG, or other physiological signals.',
              'Experience handling noisy, multichannel data and adapting models across datasets, participants, or measurement systems.',
              'Experience contributing to experimental design or collecting data from physical sensing systems.',
              'Working knowledge of signal-processing theory and techniques, including sampling, filtering, spectral analysis, and noise characterization.',
              'Current Master’s or PhD student in Computer Science, Electrical Engineering, Applied Mathematics, Computational Neuroscience, or a closely related field.',
            ],
          },
        ],
      },
    ],
  },
]

export const findJob = (slug) => jobs.find((j) => j.slug === slug)
