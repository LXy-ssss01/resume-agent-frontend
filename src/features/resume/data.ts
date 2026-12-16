export type Project = {
  title: string;
  group: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
};

export type SkillGroup = {
  title: string;
  description: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    "title": "内部研发 Agent",
    "group": "研发工具 · 2026.08 — 2026.11",
    "summary": "面向企业内部研发人员的研发助手，串联需求、需求详设及测试用例等研发环节。",
    "responsibilities": [
      "负责前端详设阶段，让 Agent 根据需求 PRD、目标仓库和前端代码规范输出前端需求详设。",
      "详设说明现有功能模块、数据结构和条件场景，并明确目标仓库需要改动的模块及具体改动点。",
      "根据用户提供的 TraceId 和环境集成 Agent Skill，通过 Python 脚本调用内部网关的 SkyWalking.trace.query，展示请求经过的服务，辅助定位接口报错涉及的下游服务。"
    ],
    "stack": [
      "LLM",
      "Python",
      "LangChain",
      "RAG",
      "ReAct",
      "Agent Skill"
    ]
  },
  {
    "title": "国际站身份认证与电子签署",
    "group": "国际站 · 2026.03 — 2026.11",
    "summary": "面向跨境电子签署场景，为国内跨境业务企业及在华外资企业提供合同签署能力，解决跨国合同签署中的效率问题。",
    "responsibilities": [
      "支持按地区接入第三方身份认证服务，全栈完成新加坡 Singpass 数字身份认证及认证签署链路开发和联调，涵盖发起页认证方式配置、签署人身份信息适配、第三方认证回跳与签署结果处理，并检验签后签名有效性和合规性。",
      "参与越南 VNPT 和香港 CorpID 身份认证对接，完成相关认证签署功能开发、异常流程处理和回归测试；结合 PC、H5 与低代码物料包完成跨应用联调。",
      "独立完成国际站 H5 高代码签署应用的灰度发布接入与发布命令适配，在灰度流量中验证签署发起、第三方身份认证回跳和签署提交等关键流程。"
    ],
    "stack": [
      "Vue 3",
      "JavaScript",
      "TypeScript",
      "内部 EDW 组件库",
      "Pinia",
      "Less",
      "qiankun",
      "Java",
      "Spring Boot",
      "MyBatis-Plus"
    ]
  },
  {
    "title": "合同文档预览、协商起草与在线填写",
    "group": "文档能力 · 2025.06 — 2026.03",
    "summary": "在电子合同签署场景下，提供 PC 与 H5 文档预览、在线填写、文件修订及指定位置盖章能力。",
    "responsibilities": [
      "负责起草任务管理和文档协商工作台开发，实现草稿创建、协商成员邀请、在线文档修订和协商记录展示。",
      "负责 PC 和 H5 合同填写页开发，完成填写任务加载、文档预览、填写控件渲染及提交前校验。",
      "负责拖拽落章交互，并处理必签和选签场景的提交规则。"
    ],
    "stack": [
      "Vue 3",
      "JavaScript",
      "TypeScript",
      "内部 EDW 组件库",
      "Pinia",
      "Less"
    ]
  }
];

export const practices: Project[] = [];

export const skillGroups: SkillGroup[] = [
  {
    title: '前端应用开发',
    description: '构建桌面端与移动端业务页面，组织组件、路由、状态和网络请求。',
    stack: ['HTML5', 'CSS3', 'TypeScript', 'DOM / BOM', 'Vue 2 / 3', 'React / JSX', 'Vue Router', 'Vuex', 'Pinia', 'Axios', 'uni-app', 'Element UI', 'Arco Design'],
  },
  {
    title: '工程化与物料',
    description: '参与多包前端工程、可复用业务物料集成、构建和灰度联调。',
    stack: ['Vite', 'Webpack', 'qiankun', 'BFF', 'Less', 'Sass', 'Git', 'Node'],
  },
  {
    title: '大模型agent开发',
    description: 'Agent 实践大模型应用开发，结合 LangGraph 组织检索与回答流程，并通过流式交互展示结果。',
    stack: ['LLM 应用集成', 'Prompt Engineering', 'LangChain', 'LangGraph', 'ReAct', 'RAG 向量检索', 'Embedding', '向量数据库', 'SSE 流式输出', 'Python'],
  },

];

export const education = {
  school: '黑龙江工程学院',
  degree: '本科',
  major: '计算机科学与技术',
  period: '2021.09 — 2025.07',
};

export const honors = [
  '大学生创业创新大赛二等奖（老年人网站）',
  '挑战杯科技程序竞赛三等奖',
  '全国大学生英语四级',
];

export const profile = {
  name: '刘芯妍',
  role: 'AI前端开发工程师',
  zodiac: '金牛座',
  mbti: 'ISFP',
  summary: '聚焦电子合同与电子签署业务，参与国际身份认证、协商起草、在线填签及指定位置盖章等前端功能，关注多端体验、组件复用和跨应用交付。',
  strengths: [
    '能在复杂业务链路中梳理页面状态、接口交互和异常反馈。',
    '具备 PC、H5 与多工程协作经验，关注功能在不同端的一致性。',
    '重视沟通协作、持续学习和交付质量。',
  ],
};
