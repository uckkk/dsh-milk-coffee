import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "奶咖配方";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "milk_coffee",
    description: "奶咖配方：按参数返回咖啡冲煮方案。",
    parameters: {"type":{"type":"string","description":"奶咖类型（拿铁/卡布奇诺/澳白/摩卡/美式/馥芮白），默认拿铁"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "拿铁";
  const rows = {
    "拿铁": { ratio: "咖啡:牛奶 = 1:3", milk: "奶泡薄（0.5cm）", tip: "牛奶打至60-65℃，绵密微泡" },
    "卡布奇诺": { ratio: "咖啡:奶:奶泡 = 1:1:1", milk: "奶泡厚（1cm+）", tip: "卡布奶泡要厚，先倒奶再刮泡" },
    "澳白": { ratio: "咖啡:牛奶 = 1:2（浓缩双份）", milk: "奶泡极薄", tip: "澳白咖啡味浓，奶泡薄如天鹅绒" },
    "摩卡": { ratio: "咖啡:巧克力酱:牛奶 = 1:1:3", milk: "奶油顶", tip: "先挤巧克力酱再萃取，加奶油" },
    "美式": { ratio: "浓缩:热水 = 1:2~1:3", milk: "无奶", tip: "先加水后加浓缩（油脂更完整）" },
    "馥芮白": { ratio: "双份浓缩:牛奶 = 1:2", milk: "薄奶泡", tip: "Flat White的澳式做法" },
  };
  const r = rows[type] || rows["拿铁"];
  return { output: { type, ratio: r.ratio, milk: r.milk, tip: r.tip, note: "奶咖核心：牛奶温度60-65℃（过高蛋白破坏发甜）、奶泡细腻无大气泡。" } };
})(args),
  }));
}

export { apply, inject, name };
