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
    'Clairvoyance is building wearable chips to measure the human body’s magnetic fields.',
    'Our breakthrough semiconductor technology is bringing biomagnetism out of the lab and into the real world, giving people unprecedented insight into their real-time biological information. Our chips will deliver richer data than any other non-invasive wearable modality, powering the next generation of AI-integrated consumer wearables, brain-computer interfaces, and medical devices.',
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
              'Hands-on experience designing, implementing, and pretraining transformer or foundation model architectures from scratch.',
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
    // DRAFT — no JD provided for this role yet. Replace with your own copy.
    slug: 'machine-learning-intern',
    title: 'Machine Learning Intern',
    location: 'South Bay Area',
    sections: [
      ABOUT,
      {
        heading: 'The Role',
        body: [
          'We are looking for a machine learning intern to work alongside our founding team on models for biomagnetic signals. You will own a well-scoped research project and ship work that directly shapes our models.',
        ],
      },
      {
        heading: 'What You’ll Do',
        body: [
          {
            ul: [
              'Run experiments on multichannel biomagnetic time-series data, analyze results and iterate quickly.',
              'Contribute code to our preprocessing, training and evaluation pipelines.',
              'Present your findings to the team.',
            ],
          },
        ],
      },
      {
        heading: 'What We’re Looking For',
        body: [
          {
            ul: [
              'Currently pursuing or recently completed a degree in Computer Science, Electrical Engineering, Computational Neuroscience or a related field.',
              'Hands-on experience with Python and a modern deep learning framework such as PyTorch.',
              'Experience with time-series or physiological data is a plus.',
            ],
          },
        ],
      },
    ],
  },
]

export const findJob = (slug) => jobs.find((j) => j.slug === slug)
