import { WorkspaceLoader } from "./workspace-loader";

const demoHtml = [
  "<h1>ބައްދަލުވުން (Meeting 2026) ހުޅުވާލި</h1>",
  "<p>iPhone 17 ވިއްކަން ފަށައިފި</p>",
  "<p>ތަރައްގީ 50% އަށް އިތުރުވި</p>",
  "<p>ޓިކެޓުގެ އަގަކީ $150 އެވެ.</p>",
  "<p>ގަވާއިދު ނަންބަރު 2023/R-105 ގެ ދަށުން</p>",
  '<p>ރައީސް ވިދާޅުވީ "Welcome to Maldives!" މިހެންނެވެ.</p>',
  "<p>ގުޅުއްވާނީ +960 333 4444 އަށް</p>",
  "<p>The word ރާއްޖެ means Maldives.</p>",
].join("");

const sampleLetterHtml = [
  '<p style="text-align: center">بسم الله الرحمن الرحيم</p>',
  '<p style="text-align: end">ވެށި ރައްކާތެރިކުރުމުގެ ޖަމްޢިއްޔާ<br>ހިތަދޫ، އައްޑޫ ސިޓީ</p>',
  "<p>އައްޑޫ ސިޓީ ކައުންސިލްގެ ސެކްރެޓޭރިއެޓަށް،</p>",
  "<p>ވެދުން ސަލާމަށް ފަހު ދަންނަވަމެވެ.</p>",
  '<p style="text-align: justify">ކައުންސިލްގެ ފަރާތުން އަބަދުވެސް ދެއްވާ އެއްބާރުލުމށް ވަރަށް ބޮޑަށް ޝުކުރު ދަންނަވަމެވެ. ރަށުގެ ކުނި މެނޭޖްކުރުމުގެ ޕްރޮޖެކްޓް (Waste Management Plan 2027) ކުރިއަށް ގެންދިއުމަށް ބޭނުންވާ މަޢުލޫމާތ ވީހާވެސް އަވަހަކަށް ފޮނުއްވައިދެއްވުމަށް އެދެމެވެ.</p>',
  "<p>We have attached the the project plan and a updated budget for your review.</p>",
  '<p style="text-align: justify">މި މަސައްކަތް ކުރިއަށް ގެންދިއުމަސް ކައުންސިލްގެ ލަފާ ހޯދުމަކީ ވަރަށް މުހިންމު ކަމެކެވެ. ބައްދަލުވުމަކަށް ވަގުތު ދެއްވައިފިނަމަ ވަރަށް ބޮޑަށް އުފާކުރާނަމެވެ.</p>',
  "<p>އިޙްތިރާމް ޤަބޫލުކުރެއްވުން އެދެމެވެ.</p>",
  "<p>15 ޑިސެމްބަރު 2026</p>",
  "<p>ޚާދިމުކުމް،</p>",
  "<p>(ސޮއި)</p>",
  "<p>ޖަމްޢިއްޔާގެ ރައީސް</p>",
].join("");

const samples = { letter: sampleLetterHtml };

export default function WritePage() {
  return <WorkspaceLoader demoHtml={demoHtml} samples={samples} />;
}
