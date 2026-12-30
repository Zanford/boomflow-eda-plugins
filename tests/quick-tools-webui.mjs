// Browser regression for the published WebUI. All fixtures are synthetic.
import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import path from "node:path";
const folder = path.resolve("plugins/zanford.schematic-quick-tools/ui");
const b = await chromium.launch({ headless: true });
try {
  const p = await b.newPage({ viewport: { width: 1080, height: 750 } });
  p.setDefaultTimeout(6500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(String(e)));
  const pageSrc = String.raw`<meta charset="utf-8"><style>body{margin:0}iframe{width:100vw;height:100vh;border:0;display:block}</style><script>
const token={channelToken:"fixture",mountGeneration:1};
const rows=["R1","C2","D3"].map((refdes,i)=>({objectId:String(i+1),occId:String(i+1),refdes,footprint:"0402",value:"1k",pageName:"Demo",rawPageName:"Demo",schematicName:"Main",hierPath:"/",key:"part/occ/"+(i+1),objectKey:"part/occ/"+(i+1),origin:[10+i*100,20],pins:[{pos:[i*100,20],state:i===2?"open":"connected",number:"1",net:i===2?"":"NET"}]}));
const ir={designIdentity:"demo.dsn",sessionId:"stub",documentEpoch:1,complete:true,parts:rows};
const scan={path:"demo.dsn",online:1,batchPins:1,onlinePins:1,electrical:1,parts:rows,sheets:[{schematicName:"Main",rawPageName:"Demo",wires:[[[0,20],[100,20]]]}]};
const kinds="IN_PIN IO_PIN OUT_PIN OC_PIN PAS_PIN HIZ_PIN OE_PIN IN_PORT IO_PORT OUT_PORT OC_PORT PAS_PORT HIZ_PORT OE_PORT DBGLOBAL UNCONNECTED".split(" ");
const erc=Object.fromEntries(kinds.map(k=>[k,Array(16).fill("-")]));
scan.config={DesignName:"Example",ReportFileName:"C:/Example/Review.drc",Action:"0",Scope:"0",Mode:"1",RunElectricRuleFloatingPins:"1",RunElectricRuleFloatingPinsOnline:"1",RunElectricalRules:"1",RunOnlineRules:"1",ShowDRCOutput:"0",ShowDRCOutputType:"1",IgnoreWarnings:"",ERCMatrix:erc,DefaultERCMatrix:erc};
scan.revision="v1";scan.sheets[0].rawPageName="Demo";scan.sheets[0].blocks=[];
scan.palette={profile:"demo01",revision:"r1",slot:"Light",writable:true,colors:{Wire:"#4200ff",Background:"#ffffff"},banks:{Light:{Wire:"#4200ff",Background:"#ffffff"},Dark:{}},preference:"Light"};
for(const [i,r] of rows.entries()){r.incomplete=0;r.value=["1k","100nF","TVS"][i];r.pins.push({pos:[i*100+24,20],state:i===2?"open":"connected",number:"2",net:i===2?"":"GND"});r.partName=["RES","CAP_NP","DIODE"][i];}
for(let i=0;i<2;i++){let id=String(i+4);rows.push({...rows[1],objectId:id,occId:id,key:"part/occ/"+id,objectKey:"part/occ/"+id,refdes:"C"+id,value:"100nF",material:{mpn:"DEMO-X",rating:"25V"},origin:[75+i*85,88],pins:[{number:"1",net:"V5",state:"connected",pos:[75+i*85,78]},{number:"2",net:"GND",state:"connected",pos:[75+i*85,98]}]})}
scan.sheets[0].wires=[[[24,20],[65,20],[65,50],[75,50],[75,78]],[[160,78],[160,50],[75,50]],[[75,98],[75,120],[160,120],[160,98]]];
scan.sheets.push({rawPageName:"控制",schematicName:"IO",wires:[[[5,30],[220,30],[220,150]]],blocks:[]});
const board={board:"Demo",units:"mm",parts:rows.map((r,i)=>({ref:["R10","C20","D3","C4","C5"][i],uid:String(i+1),value:r.value,footprint:i===1?"0603":r.footprint,partName:r.partName,pins:r.pins.map(n=>[n.number,n.net]),place:{x:1+3*i,y:i%2?8:2,side:i%2?"TOP":"BOTTOM",angle:0},pads:[["1",1+3*i,i%2?8:2,1,1],["2",1+3*i,i%2?6:4,1,1]]}))};
window.unnumbered=on=>{rows[2].refdes=on?"R?":"D3"};
window.calls=[];window.saved=[];const cache=new Map();
addEventListener("message",e=>{
 const {type,reqId,method,params}=e.data;const send=(d)=>e.source.postMessage({...token,...d},"*");
 if(type==="bf:request-init")send({type:"bf:init",pluginId:"zanford.schematic-quick-tools",pluginVersion:"3.0.0",surfaceId:"main",locale:"zh",theme:{mode:"light",style:"vega"}});
 if(type!=="bf:rpc")return;
 calls.push(method); let result={};
 if(method==="bf.ir.getSchematic")result={ir};
 if(method==="bf.ir.getBoard")result={ir:{components:board.parts.map(p=>({refdes:p.ref,objectKey:"comp/"+p.ref}))}};
 if(method==="bf.command.invoke")result={status:"committed",response:params.commandId.endsWith("board")?board:scan};
 if(method==="bf.command.plan")result={planId:"fake",operations:params.args.changes||[],report:{summary:{totalIssues:0},rows:[]}};
 if(method==="bf.command.requestApply")result={approved:false,status:"cancelled"};

 if(method==="bf.storage.set")cache.set(params.key,params.value)
 if(method==="bf.storage.delete")cache.delete(params.key)
 if(method==="bf.storage.get")result={key:params.key,found:cache.has(params.key),value:cache.get(params.key)??null};
 if(method==="bf.command.invoke"&&params.commandId.endsWith("_config")){
    const change=JSON.parse(params.args.options||"{}");
    if(params.args.action==="settings"){
      Object.assign(scan.config,change.settings);result.response={config:scan.config,revision:"v2"};
    }
    if(params.args.action==="palette"){
      result.response={...scan.palette,slot:change.slot,colors:change.banks[change.slot]};scan.palette=result.response;
    }
 }
 if(method==="bf.dialog.saveFile"){
    saved.push(params.content);result={canceled:false,bytesWritten:atob(params.content).length};
 }
 if(method==="bf.dialog.openFile")result={canceled:false,files:[{name:"example.drc",content:btoa("WARNING(ORCAP-1589): R1,NET GND\n    Main, Demo (6.096, 5.08)\n")}]};
 send({type:"bf:rpc:resp",ok:true,reqId,result});
});
window.appearance=(style,mode)=>document.querySelector('iframe').contentWindow.postMessage({...token,type:"bf:theme",theme:{mode,style,vars:{"--background":mode==="dark"?"#191919":"#fff","--foreground":mode==="dark"?"#fff":"#181818","--card":mode==="dark"?"#242424":"#fff","--muted":mode==="dark"?"#313131":"#eee","--muted-foreground":mode==="dark"?"#ccc":"#666","--border":mode==="dark"?"#555":"#ddd"}}},"*");
</script><iframe sandbox="allow-scripts" src="/index.html"></iframe>`;
  await p.route("**/*", (r) => {
    const f = new URL(r.request().url()).pathname.slice(1);
    if (!f) return r.fulfill({ contentType: "text/html", body: pageSrc });
    if (
      ![
        "index.html",
        "style.css",
        "app.js",
        "mapping.js",
        "sdk.js",
        "map.js",
        "colors.js",
        "scene.js",
        "pdf.js",
        "plan.js",
        "rules.js",
        "settings.js"
      ].includes(f)
    )
      return r.abort();
    return r.fulfill({
      headers: {
        "access-control-allow-origin": "*",
        "content-security-policy":
          "default-src 'none'; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'none'"
      },
      contentType: f.endsWith("js")
        ? "text/javascript"
        : f.endsWith("css")
          ? "text/css"
          : "text/html",
      body: fs.readFileSync(path.join(folder, f))
    });
  });
  await p.goto("https://sdk.test/");
  const ui = p.frameLocator("iframe"),
    click = (id) => ui.locator("#" + id).click();

  const snap = async () => p.waitForTimeout(130);
  const tab = (t) => ui.locator('[data-tab="' + t + '"]').click();
  const testArea = async () =>
    ui.locator("body").evaluate((el) => {
      const size = (id) => {
        const r = el.querySelector("#" + id).getBoundingClientRect();
        return r.width * r.height;
      };
      return (
        (size("map") + size("pcb")) /
        (el.ownerDocument.defaultView.innerWidth * el.ownerDocument.defaultView.innerHeight)
      );
    });
  try {
    await click("batch");
    await ui.getByText("D3.1 · 引脚未连接").first().waitFor();
    await snap("v3-issues");
    let total = 0;
    for (const style of ["vega", "nova", "lyra", "maia", "mira", "luma", "rhea"])
      for (const mode of ["dark", "light"])
        for (const width of [400, 1080]) {
          await p.setViewportSize({ width, height: 790 });
          await p.evaluate(([s, m]) => appearance(s, m), [style, mode]);
          await ui.locator('html[data-theme="' + mode + '"][data-style="' + style + '"]').waitFor();
          assert(
            await ui.locator("body").evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
            style + width
          );
          total++;
        }
    console.log("isolated theme matrix", total);
    await click("native");
    await snap("v3-rules");
    await ui.getByRole("checkbox", { name: "未连接引脚 · 实时" }).click();
    await ui.getByRole("button", { name: "ERC 矩阵" }).click();
    await ui
      .getByRole("button", { name: /输出 × 输入/ })
      .first()
      .click();
    await snap("v3-erc");
    await ui.getByRole("button", { name: "例外设置" }).click();
    await ui.getByRole("checkbox", { name: "ORCAP-1589" }).click();
    await ui.getByRole("button", { name: "应用设置" }).click();
    await click("accept");
    await ui.locator("#settings").waitFor({ state: "hidden" });
    await click("report");
    await click("accept");
    await ui
      .getByText(/ORCAP-1589 · R1/)
      .first()
      .waitFor();
    await ui.locator("#preset").selectOption("ad");
    await click("syncColors");
    await click("accept");
    await click("restoreColors");
    await click("accept");
    for (const id of ["ad", "pads", "kicad"]) {
      await click("pdf");
      await ui.locator("#pdfStyle").selectOption(id);
      if (id === "ad") await snap("v3-pdf");
      await click("pdfSave");
      await ui.getByText(/已导出智能 PDF/).waitFor();
      const data = await p.evaluate(() => saved.at(-1));
      const buf = Buffer.from(data, "base64");
      assert(buf.subarray(0, 5).equals(Buffer.from("%PDF-")));
      assert(buf.includes(Buffer.from("/Outlines")) && buf.includes(Buffer.from("/Link")));
    }
    await tab("refs");
    await p.evaluate(() => window.unnumbered(true));
    await click("number");
    await ui.getByText("R? → R2", { exact: true }).waitFor();
    await p.evaluate(() => window.unnumbered(false));
    await ui.locator("#onlyQ").uncheck();
    await click("number");
    assert.equal(await ui.locator(".row").count(), 5);
    await tab("pages");
    await click("pagePlan");
    assert.equal(await ui.locator(".row input[type=text]").first().inputValue(), "01_Demo");
    await tab("back");
    await click("diff");
    await ui.getByText("封装不一致", { exact: true }).first().waitFor();
    assert(await ui.getByLabel("选择 C2", { exact: true }).isDisabled());
    assert(await ui.getByLabel("选择 R1", { exact: true }).isChecked());
    await ui.getByText("R1 → R10").click();
    await ui.getByText("双端定位").waitFor();
    await p.waitForFunction(
      () => window.calls.filter((s) => s === "bf.view.highlight").length >= 2
    );
    assert.equal(await ui.locator("#pcb svg").getAttribute("data-mirrored"), "true");
    await snap("v3-bottom");
    console.log("dual views", await testArea());
    assert((await testArea()) > 0.6);
    await click("flip");
    assert.equal(await ui.locator("#pcb svg").getAttribute("data-mirrored"), "false");
    await click("review");
    await click("accept");
    await ui.getByText("已取消", { exact: true }).waitFor();
    await click("return");
    await ui.getByText(/^C4 →/).first().click();
    await ui.getByText("C4 ⇄ C5", { exact: true }).click();
    await click("accept");
    await ui.getByText("选中 C4 → C5", { exact: true }).waitFor();
    await p.setViewportSize({ width: 400, height: 740 });
    await snap("v3-small");
    console.log("mobile", await testArea());
    assert((await testArea()) > 0.6);
    assert.deepEqual(errors, []);
    console.log("v3 integration PASS");
  } catch (e) {
    await snap("v3-failed");
    console.log(
      (await ui.locator("body").innerText()).slice(0, 440),
      errors,
      await p.evaluate(() => calls.slice(-6))
    );
    throw e;
  }
} finally {
  await b.close();
}
