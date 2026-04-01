export default [
  {
    name: 'Blog Title',
    desc: 'Generate catchy and SEO-friendly titles for your blog posts based on your niche and outline.',
    category: 'Blog',
    icon: 'https://cdn-icons-png.flaticon.com/128/4659/4659050.png',
    aiPrompt: 'Give me 5 catchy blog topic ideas in bullet points based on the given niche and outline. Provide the result in Rich Text Editor format.',
    slug: 'generate-blog-title',
    form: [
      { label: 'Enter your blog niche', field: 'input', name: 'niche', required: true },
      { label: 'Enter blog outline', field: 'textarea', name: 'outline' }
    ]
  },
  {
    name: 'Deep Research',
    desc: 'Get a comprehensive research summary on any topic to kickstart your content creation.',
    category: 'Research',
    icon: 'https://cdn-icons-png.flaticon.com/128/6012/6012178.png',
    aiPrompt: 'Provide a detailed research summary on the given niche and outline. Include key facts, statistics, and main talking points in Rich Text Editor format.',
    slug: 'deep-research',
    form: [
      { label: 'Enter your research topic', field: 'input', name: 'niche', required: true },
      { label: 'Enter specific focus area', field: 'textarea', name: 'outline' }
    ]
  },
  {
    name: 'Content Summarizer',
    desc: 'Condense long articles or outlines into concise, impactful summaries.',
    category: 'Blog',
    icon: 'https://cdn-icons-png.flaticon.com/128/684/684930.png',
    aiPrompt: 'Summarize the provided content into a concise paragraph followed by 3 key takeaways in bullet points. Use Rich Text Editor format.',
    slug: 'summarize-content',
    form: [
      { label: 'Enter topic/niche', field: 'input', name: 'niche', required: true },
      { label: 'Enter content to summarize', field: 'textarea', name: 'outline' }
    ]
  },
  {
    name: 'Instagram Captions',
    desc: 'Craft engaging captions and find relevant keywords for your Instagram posts.',
    category: 'Social Media',
    icon: 'https://cdn-icons-png.flaticon.com/128/2111/2111463.png',
    aiPrompt: 'Write 3 engaging Instagram captions (one short, one long, one emoji-only) based on the niche and context provided. Include 5 relevant hashtags at the end.',
    slug: 'instagram-captions',
    form: [
      { label: 'Enter post niche', field: 'input', name: 'niche', required: true },
      { label: 'What is the post about?', field: 'textarea', name: 'outline' }
    ]
  },
  {
    name: 'YouTube Descriptions',
    desc: 'Generate SEO-optimized descriptions and tags for your YouTube videos.',
    category: 'YouTube',
    icon: 'https://cdn-icons-png.flaticon.com/128/174/174883.png',
    aiPrompt: 'Generate a detailed YouTube video description based on the video title (niche) and outline. Include a "What you will learn" section and 5-7 tags/hashtags.',
    slug: 'youtube-description',
    form: [
      { label: 'Enter video title', field: 'input', name: 'niche', required: true },
      { label: 'Enter video outline/context', field: 'textarea', name: 'outline' }
    ]
  },
  {
    name: 'Trendy Hashtags & Tags',
    desc: 'Find the most popular hashtags and tags for your content to boost visibility.',
    category: 'SEO',
    icon: 'https://cdn-icons-png.flaticon.com/128/5380/5380100.png',
    aiPrompt: 'Suggest 20 trendy and relevant hashtags and 10 SEO tags based on the given niche and content outline. Categorize them by popularity.',
    slug: 'generate-tags',
    form: [
      { label: 'Enter content niche', field: 'input', name: 'niche', required: true },
      { label: 'Enter content context', field: 'textarea', name: 'outline' }
    ]
  },
  {
    name: 'Product Descriptions',
    desc: 'Generate compelling and persuasive product descriptions that drive sales and conversions.',
    category: 'E-commerce',
    icon: 'https://cdn-icons-png.flaticon.com/128/679/679927.png',
    aiPrompt: 'Write a persuasive product description for the given product name and key features. Highlight benefits and use a call-to-action. Result in Rich Text Editor format.',
    slug: 'product-description',
    form: [
      { label: 'Product Name', field: 'input', name: 'niche', required: true },
      { label: 'Key Features/Benefits', field: 'textarea', name: 'outline' }
    ]
  },
  {
    name: 'LinkedIn Posts',
    desc: 'Create professional and thought-provoking LinkedIn posts to build your personal brand.',
    category: 'Social Media',
    icon: 'https://cdn-icons-png.flaticon.com/128/3536/3536505.png',
    aiPrompt: 'Craft a professional LinkedIn post based on the given topic and context. Use an engaging hook, valuable insights, and 3-5 relevant hashtags. Result in Rich Text Editor format.',
    slug: 'linkedin-post',
    form: [
      { label: 'Post Topic', field: 'input', name: 'niche', required: true },
      { label: 'Key points or context', field: 'textarea', name: 'outline' }
    ]
  }
]