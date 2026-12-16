import type { ComponentDetail } from "./types";

/** 认证区块：登录、注册、验证码、引导与双因素设置 */
export const detailsG: Record<string, ComponentDetail> = {
  "otp-input": {
    whenNotToUse: [
      "需要用户记住并手动回填的密码时用 password-field，验证码只适用于一次性凭证。",
      "普通文本、邮箱或搜索输入用 input / search-field，不要拆成多个单字符格子。",
      "开启双因素同时需要二维码、备份码与验证步骤时用 two-factor-setup。",
    ],
    keyboard: [
      { keys: "left", action: "把焦点移到前一个验证码格" },
      { keys: "right", action: "把焦点移到后一个验证码格" },
      { keys: "backspace", action: "当前格为空时删除前一格并回退" },
      { keys: "delete", action: "删除当前格内容，焦点保持不动" },
      { keys: "tab", action: "离开整组验证码输入" },
    ],
    motion:
      "输入后焦点环在槽位之间滑动，错误出现时整行左右轻晃一次；提示与错误文案按词上浮淡入，行高随文案展开。reduced motion 下取消滑动与晃动，只保留淡入。",
    responsive:
      "槽位宽度随容器收缩，390px 下六位仍保持单行；长度更长时按最小宽度等比缩小，不会挤出卡片。",
    performance:
      "每一格只渲染一个受控 input，粘贴与整段输入一次更新整串值；不要在上层每次按键时重建整个区块。",
    notesForAi:
      "客户端组件；label 必填并作为 group 的可访问名称。value / onChange 受控，数字验证码传 inputMode=\"numeric\"；错误通过 error 传入，不要直接改内部 DOM。",
  },
  "sign-in": {
    whenNotToUse: [
      "需要邮箱加密码的整页登录用 login-split，不要在一个登录卡里混入两套主流程。",
      "首次注册用 signup-form；只发魔法链接时用 magic-link。",
      "只需要一个验证码输入时用 otp-input，不必带账号选择与单点登录。",
    ],
    keyboard: [
      { keys: "enter", action: "提交当前邮箱或验证码步骤" },
      { keys: "tab", action: "在账号、第三方登录与继续按钮之间移动" },
      { keys: "left", action: "在验证码槽位间向前移动" },
      { keys: "right", action: "在验证码槽位间向后移动" },
      { keys: "backspace", action: "删除当前或前一个验证码数字" },
    ],
    motion:
      "邮箱、验证码与完成步骤依次横向交叉淡入，卡片高度用 spring 跟随内容；验证码错误时整行轻晃。reduced motion 下只做淡入淡出。",
    responsive:
      "390px 下账号列表改为单列，第三方登录按钮换行，卡片保留 24px 页边距；长邮箱在输入框内滚动而不撑宽布局。",
    performance:
      "只挂载当前步骤的表单，验证码定时器与动画在卸载时清理；账号数据来自 sign-in.data.ts，避免把大段演示数据写进渲染逻辑。",
    notesForAi:
      "客户端组件；demoCode 仅用于演示，真实项目由 onSignIn 接管登录结果。账号数据从 sign-in.data.ts 读取并替换为你的用户列表，onSignIn 的 method 区分通行密钥、验证码与第三方登录。完整接入示例见预览的 Code 标签；组件内的发送与校验定时器需要替换为你的 /api/auth 请求。",
  },
  "login-centered": {
    whenNotToUse: [
      "需要邮箱加密码的整页登录用 login-split，魔法链接用 login-immersive。",
      "只需要六位验证码输入时用 otp-input，不需要整页背景与通行密钥。",
      "只差一个注册表单时用 signup-form，不要复用整页登录外壳。",
    ],
    keyboard: [
      { keys: "enter", action: "提交邮箱或验证码" },
      { keys: "tab", action: "在通行密钥、邮箱切换与第三方登录之间移动" },
      { keys: "space", action: "触发当前聚焦的按钮" },
      { keys: "left", action: "在验证码槽位间向前移动" },
      { keys: "right", action: "在验证码槽位间向后移动" },
    ],
    motion:
      "通行密钥验证时指纹图标脉冲，步骤在卡片内从右向左交叉淡入；环形背景的线条随滚动轻微漂移。reduced motion 下停用漂移与脉冲。",
    responsive:
      "390px 下卡片贴边保留 20px，隐藏最外层背景环，标题、说明与按钮保持单列可读。",
    performance:
      "背景环为 SVG 与 CSS，不参与布局测量；步骤内容按需挂载，验证码与重发定时器在卸载时清理。",
    notesForAi:
      "客户端组件；区块自带整页高度，放进独立登录路由即可。onSignIn 的第三个参数区分 sign-in / sign-up，demoEmail 用于模拟通行密钥账户。预览的 Code 标签提供完整接入示例，接入时把通行密钥与验证码的演示定时器替换为真实的 WebAuthn / 服务端校验。",
  },
  "signup-form": {
    whenNotToUse: [
      "老用户登录用 sign-in 或 login-split，不要把登录与注册合并成一张表单。",
      "免密注册用 otp-input 或 magic-link，不需要密码强度与确认密码。",
      "邀请成员等内部管理场景用表单组件组合，不要复用面向消费者的注册卡。",
    ],
    keyboard: [
      { keys: "enter", action: "提交当前注册表单" },
      { keys: "tab", action: "在全名、邮箱、密码、订阅与提交之间移动" },
      { keys: "space", action: "勾选或取消产品更新复选框" },
      { keys: "enter", action: "在密码可见性按钮上切换显示状态" },
    ],
    motion:
      "通过校验后表单横向滑出、完成状态从右侧进入，密码强度条按分数用 spring 收束；错误文案展开时卡片高度跟随。reduced motion 下取消位移动画。",
    responsive:
      "390px 下三个字段与按钮纵向排列，密码强度条与提示不换行溢出；完成状态的标题与说明保持单列。",
    performance:
      "校验只在输入与提交时运行，密码强度为纯字符串计算；onSubmit 抛出错误时保留已填内容，不重建表单。",
    notesForAi:
      "客户端组件；onSubmit 接收 { name, email, password, productUpdates }，返回 Promise 时按钮进入 pending。服务端错误通过 serverError 显示在提交按钮上方，第三方登录通过 onProvider 接管。",
  },
  "login-split": {
    whenNotToUse: [
      "以通行密钥为主的登录用 login-centered，不要用密码步骤伪装。",
      "魔法链接登录用 login-immersive；注册用 signup-form。",
      "没有品牌照片可用的场景用 login-centered，避免右栏留出无意义空白。",
    ],
    keyboard: [
      { keys: "enter", action: "提交邮箱或密码步骤" },
      { keys: "tab", action: "在邮箱、密码、显示密码与链接之间移动" },
      { keys: "space", action: "切换密码可见性" },
      { keys: "enter", action: "触发当前聚焦的链接或按钮" },
    ],
    motion:
      "邮箱到密码步骤横向滑动并带轻微模糊，右栏照片保持静止形成对比；密码错误时字段下方展开提示。reduced motion 下改为直接淡入。",
    responsive:
      "宽度低于 860px 时隐藏右侧照片，表单占满整页并保留 24px 页边距；390px 下标题与第三方登录按钮纵向排列。",
    performance:
      "照片使用固定比例容器并处理加载失败，避免布局跳动；表单只挂载当前步骤，演示账号数据为常量。",
    notesForAi:
      "客户端组件；demoPassword 默认 \"uiora-demo\"，仅用于演示。links 可传 signUp / terms / privacy 的真实地址；photoSrc 加载失败会自动隐藏右栏。预览的 Code 标签提供完整接入示例；submitPassword 里的 demoPassword 判断必须替换为服务端密码校验。",
  },
  "login-immersive": {
    whenNotToUse: [
      "需要应用内输入验证码时用 login-centered，魔法链接不要求用户离开页面。",
      "需要邮箱加密码的登录用 login-split。",
      "没有高质量品牌照片时用 login-centered，整幅背景会放大图片瑕疵。",
    ],
    keyboard: [
      { keys: "enter", action: "提交邮箱或重新发送链接" },
      { keys: "tab", action: "在邮箱、第三方登录、重发与法律链接之间移动" },
      { keys: "space", action: "触发当前聚焦的按钮" },
    ],
    motion:
      "发送后玻璃卡片折合信封封口，倒计时数字逐位滚动；背景照片轻微缩放。reduced motion 下只保留淡入和静态信封。",
    responsive:
      "390px 下卡片贴边保留 20px，背景照片裁切到主体，第三方登录按钮纵向排列，法律文案换行不溢出。",
    performance:
      "背景图使用固定尺寸与 onError 处理；倒计时只在发送后启动，并在卸载时清理定时器。",
    notesForAi:
      "客户端组件；resendSeconds 控制重发间隔，expiresInMinutes 仅影响展示。photoSrc 加载失败会隐藏照片；onSignIn 的 method 区分 Magic link 与第三方登录。预览的 Code 标签提供完整接入示例；send() 目前只模拟发送，接入时替换为 /api/auth/magic-link/send，并在邮件回调页完成会话创建。",
  },
  "onboarding-illustration": {
    whenNotToUse: [
      "需要用户逐项勾选完成任务时用 onboarding-checklist。",
      "需要收集输入的多步流程用 multi-step-form，插画引导不承载表单字段。",
      "只是展示只读进度时用 stepper。",
    ],
    keyboard: [
      { keys: "tab", action: "在跳过、上一步与下一步之间移动" },
      { keys: "enter", action: "触发当前聚焦的按钮" },
      { keys: "space", action: "触发当前聚焦的按钮" },
    ],
    motion:
      "步骤切换时插画场景与文案交叉淡入并轻微位移，进度点用 spring 切换宽度；最后一步徽章带一次缩放。reduced motion 下只替换内容。",
    responsive:
      "390px 下插画按容器宽度缩放，标题与说明换行，跳过与上一步按钮收进同一行，下一步保持主按钮宽度。",
    performance:
      "插画为内联 SVG，无额外图片请求；每次只渲染当前场景，步骤数据为模块常量。",
    notesForAi:
      "客户端组件；文案与插画固定在组件内，onDone 在最后一步 Get started 时触发，onSkip 在跳过时触发。需要自定义步骤内容时改用 multi-step-form。",
  },
  "multi-step-form": {
    whenNotToUse: [
      "只有一组字段时直接用 form-field 与 input 组合，不必引入步骤外壳。",
      "步骤是待办清单而非输入表单时用 onboarding-checklist。",
      "只需要展示流程位置时用 stepper。",
    ],
    keyboard: [
      { keys: "enter", action: "提交当前步骤并进入下一步" },
      { keys: "tab", action: "在当前步骤的字段与按钮之间移动" },
      { keys: "space", action: "触发当前聚焦的按钮" },
    ],
    motion:
      "步骤面板按方向横向交叉淡入，卡片高度用 spring 跟随内容；最后一步完成后切换到成功状态。reduced motion 下只做淡入。",
    responsive:
      "390px 下步骤列表改为紧凑横向进度，表单字段单列排列；长内容在步骤内滚动而不是撑高整页。",
    performance:
      "只渲染当前步骤的 content，steps 数组变化才重新计算进度；高度用 ResizeObserver 测量并在卸载时断开。",
    notesForAi:
      "客户端组件；steps 每项需要稳定的 id、title 与 content，content 为 ReactNode。onComplete 在最后一步提交后调用，initialStep 会被夹在有效范围内。",
  },
  "two-factor-setup": {
    whenNotToUse: [
      "只需要输入一次性验证码时用 otp-input，不需要二维码与备份码。",
      "完整的账户安全页用 security-settings，双因素设置只是其中一块。",
      "仅支持短信验证码的产品不要用验证器二维码流程。",
    ],
    keyboard: [
      { keys: "left", action: "在六位验证码槽位间向前移动" },
      { keys: "right", action: "在六位验证码槽位间向后移动" },
      { keys: "backspace", action: "当前格为空时删除前一格并回退" },
      { keys: "delete", action: "删除当前验证码数字" },
      { keys: "enter", action: "提交验证码或确认已保存备份码" },
      { keys: "tab", action: "在复制、下载、上一步与继续之间移动" },
    ],
    motion:
      "扫码、验证与完成步骤横向切换，验证成功时输入槽收束成对勾；备份码区域展开时卡片高度跟随。reduced motion 下只做淡入与图标替换。",
    responsive:
      "390px 下二维码与说明改为上下堆叠，二维码缩到容器宽度以内，六位输入格与备份码表格横向滚动。",
    performance:
      "TOTP 使用 Web Crypto 在客户端按需计算，二维码为确定性 SVG 矩阵，不请求网络；备份码下载在点击时生成 Blob 并释放。",
    notesForAi:
      "客户端组件；secret 必须是 Base32，verifyCode(code, signal) 返回 Promise<boolean>，onEnable(signal) 在用户确认保存后调用。二维码为演示矩阵，接入真实服务时替换为 otpauth URI 生成的二维码。",
  },
  "magic-link": {
    whenNotToUse: [
      "需要用户留在应用内输入验证码时用 login-centered，不要让用户切换邮件应用。",
      "需要邮箱加密码的登录用 login-split；整幅照片上的登录用 login-immersive。",
      "没有邮件发送能力时不要用 magic-link，表单只负责收集地址。",
    ],
    keyboard: [
      { keys: "enter", action: "提交邮箱发送链接" },
      { keys: "tab", action: "在邮箱、第三方登录、邮件快捷方式与重发之间移动" },
      { keys: "space", action: "触发当前聚焦的按钮" },
    ],
    motion:
      "发送后卡片折叠成收件箱状态，信封封口合上，重发倒计时数字逐位滚动；错误提示在字段下方展开。reduced motion 下只做淡入。",
    responsive:
      "390px 下第三方登录按钮与邮件快捷方式纵向排列，卡片贴边保留 20px，长邮箱在输入框内滚动。",
    performance:
      "发送与第三方登录都接收 AbortSignal，组件卸载时中止请求；倒计时定时器在卸载时清理。",
    notesForAi:
      "客户端组件；providers 或 mailApps 传 [] 可隐藏对应区域。onSendLink 与 onProviderSignIn 可返回 Promise 并抛错显示内联错误；validateEmail 可在格式校验后追加业务校验。",
  },
};
