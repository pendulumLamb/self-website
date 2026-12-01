export interface TechItem {
  label: string
  icon?: string
  logo?: string
  color?: string
}

export interface TechGroup {
  title: string
  items: TechItem[]
}

export interface WorkExperience {
  period: string
  company: string
  companyNote?: string
  role: string
  tasks: string[]
}

export interface Project {
  title: string
  subtitle: string
  logo?: string
  description: string
  note: string
  tags: string[]
  image: string
  previewImages?: string[]
  previewQr?: string
  previewUrl?: string
  previewDisabledTip?: string
}

export interface ArtCollection {
  slug: string
  title: string
  cover: string
  summary: string
  hint?: string
  href?: string
  images: string[]
}

function workImageList(folder: string, files: string[]) {
  return files.map(file => `/works/collections/${folder}/${file}`)
}

export function getWorkCountLabel(isEnglish: boolean, count: number) {
  return isEnglish ? `${count} works` : `${count} 张作品`
}

export function getAboutIntroParagraphs(isEnglish: boolean) {
  return isEnglish
    ? [
        'I graduated from Anhui Polytechnic University in 2023 with a degree in Internet of Things Engineering. While at university, I joined the IoT Association and took part in several student competitions.',
        'I began taking on freelance projects in college. After graduation, I worked in automotive testing, IoT, and full-stack software development.',
        'I focus on product design and practical implementation, favoring experiences that feel minimal, restrained, and warm. I continue to explore new technologies with curiosity and enthusiasm for development.'
      ]
    : [
        '2023年毕业于安徽工程大学，学习物联网工程专业。在校加入物联网协会，并参与多项大学生竞赛。',
        '大学期间开始承接外包项目，毕业后从事车载测试、物联网与软件全栈开发。',
        '关注产品设计与技术落地，偏爱极简、克制、温暖的设计体验。持续探索新技术，保持好奇心与开发热情。'
      ]
}

export function getTechGroups(isEnglish: boolean): TechGroup[] {
  return [{
    title: isEnglish ? 'Languages' : '编程语言',
    items: [{
      label: 'C',
      icon: 'simple-icons:c',
      color: '#A8B9CC'
    }, {
      label: 'Python',
      icon: 'simple-icons:python',
      color: '#3776AB'
    }, {
      label: 'Js',
      icon: 'simple-icons:javascript',
      color: '#F7DF1E'
    }, {
      label: 'Ts',
      icon: 'simple-icons:typescript',
      color: '#3178C6'
    }, {
      label: 'Java',
      icon: 'simple-icons:openjdk',
      color: '#007396'
    }]
  }, {
    title: isEnglish ? 'Frontend' : '前端',
    items: [{
      label: 'Vue',
      icon: 'simple-icons:vuedotjs',
      color: '#4FC08D'
    }, {
      label: 'Nuxt.Js',
      icon: 'simple-icons:nuxt',
      color: '#00DC82'
    }, {
      label: 'React',
      icon: 'simple-icons:react',
      color: '#61DAFB'
    }]
  }, {
    title: isEnglish ? 'Cross-platform' : '跨端框架',
    items: [{
      label: 'uni-app',
      logo: '/tech-logos/uni-app.png'
    }, {
      label: 'Electron',
      icon: 'simple-icons:electron',
      color: '#47848F'
    }]
  }, {
    title: isEnglish ? 'Backend' : '后端',
    items: [{
      label: 'Fastapi',
      icon: 'simple-icons:fastapi',
      color: '#009688'
    }, {
      label: 'Spring Boot',
      icon: 'simple-icons:springboot',
      color: '#6DB33F'
    }]
  }, {
    title: isEnglish ? 'Infrastructure' : '基础设施',
    items: [{
      label: 'Git',
      icon: 'simple-icons:git',
      color: '#F05032'
    }, {
      label: 'MySQL',
      icon: 'simple-icons:mysql',
      color: '#4479A1'
    }, {
      label: 'MongoDB',
      icon: 'simple-icons:mongodb',
      color: '#47A248'
    }, {
      label: 'Redis',
      icon: 'simple-icons:redis',
      color: '#FF4438'
    }, {
      label: 'Vercel',
      icon: 'simple-icons:vercel',
      color: '#111111'
    }, {
      label: 'Cloudflare',
      icon: 'simple-icons:cloudflare',
      color: '#F38020'
    }, {
      label: isEnglish ? 'WeChat Mini Program' : '微信小程序',
      icon: 'simple-icons:wechat',
      color: '#07C160'
    }, {
      label: 'Linux',
      icon: 'simple-icons:linux',
      color: '#FCC624'
    }, {
      label: 'Docker',
      icon: 'simple-icons:docker',
      color: '#2496ED'
    }, {
      label: 'Nginx',
      icon: 'simple-icons:nginx',
      color: '#009639'
    }]
  }, {
    title: isEnglish ? 'IoT' : '物联网',
    items: [{
      label: 'Arduino',
      icon: 'simple-icons:arduino',
      color: '#00979D'
    }, {
      label: 'esp32',
      icon: 'simple-icons:espressif',
      color: '#E7352C'
    }, {
      label: isEnglish ? 'Raspberry Pi' : '树莓派',
      icon: 'simple-icons:raspberrypi',
      color: '#A22846'
    }, {
      label: 'STM32',
      icon: 'simple-icons:stmicroelectronics',
      color: '#03234B'
    }, {
      label: isEnglish ? 'Alibaba Cloud IoT' : '阿里云IoT',
      icon: 'simple-icons:alibabacloud',
      color: '#FF6A00'
    }]
  }, {
    title: 'AI Agent',
    items: [{
      label: 'LangGraph',
      logo: '/tech-logos/langgraph.png'
    }, {
      label: 'Codex',
      logo: '/tech-logos/codex-color.png'
    }, {
      label: 'Claude Code',
      logo: '/tech-logos/claudecode-color.png'
    }, {
      label: 'Open Code',
      logo: '/tech-logos/opencode.png'
    }]
  }, {
    title: isEnglish ? 'Design' : '设计',
    items: [{
      label: 'MasterGo',
      logo: '/tech-logos/mastergo.ico'
    }, {
      label: 'Figma',
      icon: 'simple-icons:figma',
      color: '#F24E1E'
    }, {
      label: 'Tapnow',
      logo: '/tech-logos/tapnow.png'
    }]
  }]
}

export function getWorkExperiences(isEnglish: boolean): WorkExperience[] {
  return isEnglish
    ? [{
        period: '2025.02-2026.11',
        company: 'Shanghai Yongxing Trading Co., Ltd.',
        role: 'Technical Engineer',
        tasks: ['Managed daily operations and warehouse management for the e-commerce company, and handled technical development based on business needs.', 'Provided operational support for e-commerce activities, assisting with daily graphic design and AI video generation and editing, primarily using ComfyUI, Codex, and other agents to improve visual content production efficiency.', 'Participated in daily store operations across JD, Taobao, Tmall, and Douyin, ensuring stable multi-platform business operations.', 'Independently built management systems, AI agents, and automation tools to improve production efficiency and operational automation.', 'Maintained ERP software, developed interfaces for inventory statistics, data analysis, and financial integration; built a content management system for images, videos, and copy, deployed on the internal network for employee access.']
      }, {
        period: '2023.07-2025.02',
        company: 'Xiangyi Software Technology Co., Ltd.',
        role: 'Full-stack Engineer',
        tasks: ['Designed software UI prototypes, produced design prototypes and supporting assets, and led the full lifecycle of development, testing, deployment, and launch.', 'Maintained and developed the company\'s core platform built with Spring Boot and Vue 3, covering user fund processing, multi-level agent permission management, and bank-enterprise direct connection.', 'Led the development of a Python-based data analysis module and expanded FastAPI backend functionality.', 'Delivered multiple outsourced projects across smart hardware, mini programs, apps, and websites.', 'Led the development team in project analysis, formulated development plans, and drove efficient execution.', 'Handled sales coordination for the company\'s hardware products.']
      }, {
        period: '2023.02-2023.07',
        company: 'Bitech Automotive Electronics (Wuhu) Co., Ltd.',
        companyNote: 'Formerly Bosch Automotive Electronics (Wuhu) Co., Ltd.',
        role: 'Test Engineer',
        tasks: ['Used CAN tools to perform diagnostic testing on automotive instrument clusters, ensuring product performance and reliability met standards.', 'Wrote detailed test cases covering various driving scenarios and fault conditions to improve test coverage and accuracy.', 'Wrote CAPL scripts to automate test processes and improve testing efficiency and coverage.', 'Stationed on-site at the port, supervising the operation and maintenance of test equipment to ensure a stable and secure test environment.', 'Performed in-vehicle network debugging, resolved network faults, and optimized data transmission performance to improve vehicle communication efficiency.']
      }]
    : [{
        period: '2025.02-2026.11',
        company: '上海邕兴贸易有限公司',
        role: '技术工程师',
        tasks: ['负责电商公司日常运营和仓库管理，并根据业务需求进行技术开发。', '负责电商产业相关运维支持，协助完成日常美工出图及 AI 视频生成与剪辑，主要使用 ComfyUI、Codex 及其他 Agent 进行内容产出。', '参与京东、淘宝、天猫及抖音等平台的店铺日常运营，保障多平台业务稳定运行。', '独立搭建管理系统、AI Agent 和自动化工具，提升生产效率与运维自动化水平。', '维护 ERP 软件，开发进销存统计、数据分析和财务对接接口；搭建内容管理系统管理图片、视频、文案等资产，部署在内网供员工取用。']
      }, {
        period: '2023.07-2025.02',
        company: '享易软件科技有限公司',
        role: '全栈工程师',
        tasks: ['负责软件 UI 原型设计，输出设计原型及配套素材，并主导开发、测试、部署及上线全流程。', '维护并开发公司基于 Spring Boot 与 Vue 3 构建的核心平台，涵盖用户资金处理、多级代理权限管理及银企直连功能。', '主导基于 Python 的数据分析模块及 FastAPI 后端功能扩展。', '承担多个外包项目开发工作，涵盖智能硬件、小程序、App 及网站等多类型产品。', '领导开发小组进行项目分析，制定开发计划并推动项目高效执行。', '负责公司硬件产品销售对接。']
      }, {
        period: '2023.02-2023.07',
        company: '伯泰克汽车电子（芜湖）有限公司',
        companyNote: '前博世汽车电子（芜湖）有限公司',
        role: '测试工程师',
        tasks: ['利用 CAN 工具进行汽车仪表主机的诊断测试，确保产品性能和可靠性符合标准。', '编写详细的测试用例，覆盖各种驾驶场景和故障条件，提高测试的全面性和准确性。', '编写 CAPL 脚本，实现自动化测试流程，提高测试效率和覆盖率。', '在港口现场驻场，监督测试设备的运行和维护，确保测试环境稳定安全。', '进行车载网络调试，解决网络故障，优化数据传输性能，提升车辆通信效率。']
      }]
}

export function getProjects(isEnglish: boolean): Project[] {
  return isEnglish
    ? [{
        title: 'Infinite-Canvas',
        subtitle: 'Open-source infinite canvas project',
        description: 'Contribute to and maintain Bilibili creator wuli大雄\'s open-source infinite canvas project, collaborating on node-based AI creation, canvas editing, and the workflow experience.',
        note: 'The repository has 2.6k stars and uses an infinite canvas to host AI generation workflows and asset management for images, videos, and more. It integrates AI knowledge-base Q&A and preset ComfyUI workflows while also letting you plug in your own ComfyUI workflows, exploring directions like canvas editing, asset orchestration, workflow-style creative tooling, and AI Agents.',
        tags: ['Open Source', 'React', 'TypeScript', 'Python', 'HTML', 'AI Workflow', 'Full-stack'],
        image: '/projects/infinite-canvas-open-source.png',
        previewUrl: 'https://github.com/hero8152/Infinite-Canvas'
      }, {
        title: 'Chen Xuyuan Hair Loss Detection',
        subtitle: 'Hair loss self-screening mini program',
        description: 'An AI agent mini program built with uni-app and FastAPI. Users upload head photos from multiple angles, and the agent evaluates them against a medical knowledge base.',
        note: 'Designed according to Apple Human Interface Guidelines, with a polished interface, novel features, and straightforward interactions. Both frontend and backend performance have been optimized to deliver an exceptional mini program experience.',
        tags: ['Uni-app', 'WeChat Mini Program', 'Python', 'FastAPI', 'Agent', 'Knowledge Base', 'Database', 'Full-stack'],
        image: '/projects/hair-loss-login.jpg',
        previewImages: ['/projects/hair-loss-login.jpg', '/projects/hair-loss-upload.jpg', '/projects/hair-loss-profile.jpg'],
        previewQr: '/projects/hair-loss-qr.jpg'
      }, {
        title: 'Pikitoka AI Smart Toy',
        subtitle: 'ESP32 cloud-device smart conversation toy',
        description: 'An AI interactive toy featuring the penguin characters Piki and Toka, built around an ESP32 MCU. Users connect through the companion mini program for real-time conversation, forming a complete hardware-cloud-mini program interaction loop. The project consists of embedded software and a mini program, and I was responsible for the mini program frontend and backend.',
        note: 'Independently delivered the mini program end to end: built the user-facing pages and multi-platform adaptation with uni-app, covering device connection and conversation flows; designed and implemented the business API layer with FastAPI, and integrated with the hardware side to ensure stable and responsive communication between the mini program and the ESP32 device.',
        tags: ['Uni-app', 'WeChat Mini Program', 'FastAPI', 'ESP32', 'IoT', 'Full-stack'],
        image: '/projects/piqi-tuka-login.jpg',
        previewImages: ['/projects/piqi-tuka-login.jpg', '/projects/piqi-tuka-device.jpg', '/projects/piqi-tuka-chat.jpg'],
        previewDisabledTip: 'Search on WeChat'
      }, {
        title: 'EasyIoT',
        subtitle: 'Intelligent IoT cloud platform',
        logo: '/projects/easyiot-logo.png',
        description: 'A lightweight IoT application cloud platform that supports no-code and MCU low-code development, as well as self-built IoT systems.',
        note: 'Developed by the IoT Open Innovation Lab of Anhui Polytechnic University, with development boards and supporting facilities to help users quickly build and learn IoT applications. It covers Web, H5-mobile, and App clients, with rich teaching resources, project cases, and customized services.',
        tags: ['Vue', 'Java', 'MQTT', 'IoT', 'MCU'],
        image: '/projects/easyiot-preview.png',
        previewUrl: 'https://www.easyiothings.com/'
      }, {
        title: 'Blockchain IoT Tea Traceability System',
        subtitle: 'Tea traceability system based on blockchain and IoT',
        description: 'A university entrepreneurship project that combines smart contracts on blockchain with IoT data, making the data tamper-resistant, stable, and secure while keeping the full tea production-to-sales chain transparent.',
        note: 'IoT sensing devices upload data to the cloud and form blocks. Each node then generates data through sensing and recording, and those node records form a blockchain. Users scan the product label code in the app to view the full-chain data. This decentralized approach protects the natural integrity of the data. The blockchain uses Ethereum, the app is built with uni-app, and the service is built on Spring Boot.',
        tags: ['IoT', 'Blockchain', 'Uni-app', 'Vue', 'Java'],
        image: '/projects/tea-traceability.jpg',
        previewUrl: 'https://b23.tv/yor2Hbh',
        previewDisabledTip: 'Watch the intro video.'
      }, {
        title: 'Commerce Project',
        subtitle: 'Full-stack commerce system for a client',
        description: 'A complete commerce project built for a client, covering a web admin, mini program, and admin management. Features included login, the full shopping flow, coupons, and WeChat Pay. The project eventually stalled because of poor client-side operations.',
        note: 'Built with FastAPI, Vue, Element Plus, and Uni-app, with a friendly interface and comprehensive features.',
        tags: ['FastAPI', 'Vue', 'Element Plus', 'Uni-app', 'MySQL', 'Redis', 'Alibaba Cloud OSS', 'Full-stack'],
        image: '/projects/go-mall-web.png',
        previewImages: ['/projects/go-mall-web.png', '/projects/go-mall-mini.jpg'],
        previewDisabledTip: 'Client project. Not online anymore.'
      }]
    : [{
        title: 'Infinite-Canvas',
        subtitle: '开源无限画布项目',
        description: '参与并维护 Bilibili UP 主 wuli大雄 的开源无限画布项目，围绕节点式 AI 创作、画布编辑与工作流体验进行协作。',
        note: '项目 GitHub 仓库已获得 2.6k stars，用无限画布承载图片、视频等 AI 生成流程和素材管理。集成AI知识库问答、预设comfyUI工作流，也可自行接入comfyUI工作流。探索画布编辑、素材编排、工作流式创作工具、AI Agent等方向。',
        tags: ['开源项目', 'AI 创作', '工作流', 'Python', 'HTML', 'GitHub 2.6k stars', '全栈'],
        image: '/projects/infinite-canvas-open-source.png',
        previewUrl: 'https://github.com/hero8152/Infinite-Canvas'
      }, {
        title: '陈叙源脱发检测',
        subtitle: '脱发自检小程序',
        description: '基于 uni-app 和 FastAPI 开发的 AI Agent 小程序，用户可以上传各个角度的头部照片，Agent 检测后基于医学知识库给出评测结果。',
        note: '基于Apple-HIG规范设计，页面美观、功能新颖、操作简单。前后端性能均已优化，为用户打造极致的小程序使用体验',
        tags: ['Uni-app', '微信小程序', 'Python', 'Fastapi', 'Agent', '知识库', '数据库', '全栈'],
        image: '/projects/hair-loss-login.jpg',
        previewImages: ['/projects/hair-loss-login.jpg', '/projects/hair-loss-upload.jpg', '/projects/hair-loss-profile.jpg'],
        previewQr: '/projects/hair-loss-qr.jpg'
      }, {
        title: '皮奇图卡 AI 智能玩具',
        subtitle: 'ESP32 端云协同智能对话玩具',
        description: '以“皮奇”“图卡”两只企鹅为形象 IP 的 AI 智能交互玩具，内置 ESP32 主控 MCU，用户通过配套小程序即可与玩具建立连接、进行实时对话，形成“硬件—云端—小程序”三方协同的完整交互链路。项目由嵌入式软件与小程序两部分构成，我负责小程序端的前后端开发。',
        note: '独立承担小程序端前后端全链路开发：基于 uni-app 完成用户端页面开发与多端适配，覆盖设备连接、对话交互等核心操作流程；基于 FastAPI 设计并实现业务接口层，承载用户操作相关业务逻辑，并完成与硬件端的接口对接，保障小程序与 ESP32 设备之间的通信稳定与响应及时。',
        tags: ['Uni-app', '微信小程序', 'FastAPI', 'ESP32', 'IoT', '全栈'],
        image: '/projects/piqi-tuka-login.jpg',
        previewImages: ['/projects/piqi-tuka-login.jpg', '/projects/piqi-tuka-device.jpg', '/projects/piqi-tuka-chat.jpg'],
        previewDisabledTip: '微信自行搜索'
      }, {
        title: '易联智能',
        subtitle: '智能化物联网云平台',
        logo: '/projects/easyiot-logo.png',
        description: '轻量级物联网应用云平台，支持零代码与 MCU 低代码开发。支持自建物联网系统',
        note: '由安徽工程大学物联网开放创新实验室开发，配套开发板等设施，帮助用户快速搭建和学习物联网应用。覆盖Web、H5-mobile、App等多端，提供丰富的教学资源和项目案例以及定制化服务',
        tags: ['Vue', 'Java', 'MQTT', 'IoT', '单片机'],
        image: '/projects/easyiot-preview.png',
        previewUrl: 'https://www.easyiothings.com/'
      }, {
        title: '基于区块链和物联网系统的茶叶溯源系统',
        subtitle: '区块链 + 物联网茶叶溯源系统',
        description: '大学创业项目，将智能合约（区块链）和物联网数据结合，实现数据不可篡改、稳定安全，保障茶叶在生产到销售全链路数据透明。',
        note: '物联网感知端将数据上云形成区块，之后每个节点通过感知、记录等方式产生数据，各节点数据形成区块链。用户通过App扫描产品上标签码查看全链路数据。这种去中心化方式保障了数据的纯天然。区块链使用以太坊，App使用uni-app开发，服务基于SpringBoot搭建。',
        tags: ['IoT', '区块链', 'Uni-app', 'Vue', 'Java'],
        image: '/projects/tea-traceability.jpg',
        previewUrl: 'https://b23.tv/yor2Hbh',
        previewDisabledTip: '查看介绍视频'
      }, {
        title: '商城项目',
        subtitle: '为甲方打造的全套商城项目',
        description: '为甲方打造的一款全套商城项目，包括web管理端、小程序端、后台管理端。功能包括：登录、购物全流程、优惠券、支付（仅微信）等商城基础功能。甲方运营不当最终烂尾。',
        note: '项目基于Fastapi、Vue、Element-plus、Uni-app等技术开发，具有界面友好、功能全面等特点。',
        tags: ['Fastapi', 'Vue', 'Element-plus', 'Uni-app', 'Mysql', 'Redis', '阿里云OSS', '全栈'],
        image: '/projects/go-mall-web.png',
        previewImages: ['/projects/go-mall-web.png', '/projects/go-mall-mini.jpg'],
        previewDisabledTip: '甲方项目，当前已停止运营。'
      }]
}

export function getArtCollections(isEnglish: boolean): ArtCollection[] {
  return isEnglish
    ? [{
        slug: 'drawing',
        title: 'Personal Drawings',
        cover: '/works/collections/drawing/09.jpg',
        summary: 'Hand-drawn characters, daily sketches, and drawing practice.',
        images: workImageList('drawing', ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.png', '06.jpg', '07.jpg', '08.jpg', '09.jpg', '10.jpg'])
      }, {
        slug: 'ai',
        title: 'AI Art',
        cover: '/works/collections/ai/06.png',
        summary: 'Explorations of image style, scenes, and visual concepts made with AI tools.',
        images: workImageList('ai', ['01.png', '02.png', '03.png', '04.png', '05.jpg', '06.png', '07.png', '08.png', '09.png', '10.png', '11.png', '12.png'])
      }, {
        slug: 'photo',
        title: 'Photography',
        cover: '/works/collections/photo/05.jpg',
        summary: 'Observations from nature, campus, and everyday scenes.',
        images: workImageList('photo', ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg', '07.jpg', '08.jpg'])
      }, {
        slug: 'commerce',
        title: 'E-commerce Visuals',
        cover: '/works/collections/commerce/11.png',
        summary: 'Visual design for product detail pages and brand sales pages.',
        images: workImageList('commerce', ['01.png', '02.png', '03.png', '04.png', '05.png', '06.png', '07.png', '08.png', '09.png', '10.png', '11.png', '12.png', '13.png', '14.jpg', '15.jpg', '16.png', '17.png', '18.png', '19.png', '20.png', '21.png', '22.png'])
      }, {
        slug: 'ai-video',
        title: 'AI Video',
        cover: '/works/collections/ai-video-cover.png',
        summary: 'Click through to my Bilibili profile.',
        hint: 'Open Bilibili profile',
        href: 'https://space.bilibili.com/3546668196694295/upload/video',
        images: []
      }]
    : [{
        slug: 'drawing',
        title: '个人绘画',
        cover: '/works/collections/drawing/09.jpg',
        summary: '手绘人物、日常小画和阶段性绘画练习。',
        images: workImageList('drawing', ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.png', '06.jpg', '07.jpg', '08.jpg', '09.jpg', '10.jpg'])
      }, {
        slug: 'ai',
        title: 'AI 艺术',
        cover: '/works/collections/ai/06.png',
        summary: '使用 AI 工具完成的图像风格、场景和视觉概念探索。',
        images: workImageList('ai', ['01.png', '02.png', '03.png', '04.png', '05.jpg', '06.png', '07.png', '08.png', '09.png', '10.png', '11.png', '12.png'])
      }, {
        slug: 'photo',
        title: '摄影作品',
        cover: '/works/collections/photo/05.jpg',
        summary: '自然、校园和生活场景中的观察记录。',
        images: workImageList('photo', ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg', '07.jpg', '08.jpg'])
      }, {
        slug: 'commerce',
        title: '电商图',
        cover: '/works/collections/commerce/11.png',
        summary: '面向电商产品详情页和品牌销售页面的视觉设计。',
        images: workImageList('commerce', ['01.png', '02.png', '03.png', '04.png', '05.png', '06.png', '07.png', '08.png', '09.png', '10.png', '11.png', '12.png', '13.png', '14.jpg', '15.jpg', '16.png', '17.png', '18.png', '19.png', '20.png', '21.png', '22.png'])
      }, {
        slug: 'ai-video',
        title: 'AI视频',
        cover: '/works/collections/ai-video-cover.png',
        summary: '点击跳转Bilibili主页。',
        hint: '点击跳转Bilibili主页',
        href: 'https://space.bilibili.com/3546668196694295/upload/video',
        images: []
      }]
}
