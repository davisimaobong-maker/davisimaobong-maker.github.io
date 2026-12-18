#include <iostream>
#include <fstream>
#include <string>
using namespace std;
string read(string file){
 ifstream f(file,ios::binary);
 if(!f) throw runtime_error(file);
 return {(istreambuf_iterator<char>(f)),{}};
}
int main(){
 string page=read("original.html");
 auto replace=[&](string key,string val){page.replace(page.find(key),key.size(),val);};
 replace("</style>",read("theme.css")+read("type.css")+read("film.css")+"</style>");
 replace("<a href=\"#about\">About</a>","");
 auto start=page.find("<section class=\"intro\">"), scope=page.find("<div class=\"scope\">",start), end=page.find("</section>",scope);
 string wave=page.substr(scope,end-scope);
 page.replace(start,end+10-start,read("opening.html"));

 replace("<section id=\"projects\"><h2>Interactive projects</h2>","<section id=\"projects\"><div class=\"eyebrow\">Featured projects</div><h2>Featured builds.</h2>");
 replace("<section id=\"experience\">",wave+"<section id=\"experience\">");
 replace("href=\"Davis_Etieno_Interactive_Engineering_Portfolio.html\"","href=\"index.html\"");
 struct Check { string id,title,body,control,a,b; };
 Check checks[]={
 {"arduino","Find the switching point","At 2.4 V the converter gives 491 counts. At 2.5 V it reaches 512 and the output switches on. The decision depends on the digital count.","arduinoDial","2.4 V","2.5 V"},
 {"motor","Measure the speed gap","At 50 Hz the field rotates at 1,500 rpm and the rotor at 1,440 rpm. At 60 Hz the gap grows from 60 to 72 rpm even though slip stays at 4%.","motorDial","50 Hz","60 Hz"},
 {"transformer","Reverse the voltage ratio","With 100 turns on the primary, 50 secondary turns halve the 12 V input to 6 V. Switching to 200 turns doubles the input to 24 V.","transformerDial","50 turns","200 turns"},
 {"pendulum","Compare two lengths","Increasing the length from 0.5 m to 2 m doubles the ideal period from about 1.42 s to 2.84 s. The period depends on the square root of length.","length","0.5 m","2 m"},
 {"motion","Check the inverted logic","Simulate movement. The light should go off immediately and return three seconds after the sensor clears. This checks the delayed return separately from the initial response. Run the animation to see the delay.","trigger","Simulate movement",""},
 {"generator","Double the frequency","Moving from 25 to 50 Hz doubles the peak voltage from 31.42 V to 62.83 V. The coil area, turn count and magnetic field stay fixed.","speed","25 Hz","50 Hz"},
 {"solar","Find the energy shortfall","At three peak sun hours, production falls about 104 Wh short of demand. At four hours there is an 83 Wh surplus. The daily balance crosses zero at about 3.56 hours.","sun","3 hours","4 hours"},
 {"am","Move the sidebands","Set modulation to 0.60. Increasing the message frequency from 10 to 20 Hz moves the sidebands from 90 and 110 Hz to 80 and 120 Hz. The carrier stays at 100 Hz.","msg","10 Hz","20 Hz"},
 {"circuit","Check the power calculation","With 9 Ω total resistance, 9 V produces 1 A and 9 W. Doubling the voltage to 18 V doubles the current and quadruples the power to 36 W.","volts","9 V","18 V"}
 };
 for(const auto& c:checks){
  auto pos=page.find("</div><div class=\"viz\">",page.find("id=\""+c.id+"\""));
  auto preset=[&](string label){return label.empty()?string():"<button type=\"button\" data-control=\""+c.control+"\">"+label+"</button>";};
  page.insert(pos,"<details class=\"labcheck\"><summary>Model test · "+c.title+"</summary><p>"+c.body+"</p>"+preset(c.a)+preset(c.b)+"<output aria-live=\"polite\"></output></details>");
 }
 replace("</body>",R"HTML(<script>
document.querySelectorAll('.labcheck button').forEach(button=>{
 button.addEventListener('click',()=>{
  const target=document.getElementById(button.dataset.control);
  if(target.id==='trigger')target.click();
  else {
   if(target.id==='msg')document.getElementById('mu').value='0.6';
   target.value=parseFloat(button.textContent);
   target.dispatchEvent(new Event('input',{bubbles:true}));
   draw();
  }
  button.parentElement.querySelector('output').textContent=target.id==='trigger'?'Movement triggered · Auto demo off':'Test input applied · '+button.textContent;
 });
});
</script></body>)HTML");
 replace("yld=250*.75*sun,bal=yld-666.6667","yld=window.engine?.solar(sun)??250*.75*sun,bal=yld-(window.engine?.demand()??600/.9)");
 replace("I=V/9,P=I*V","I=window.engine?.current(V)??V/9,P=window.engine?.power(V)??I*V");
 replace("</head>",R"HTML(<link rel="modulepreload" href="./portfolio.js"></head>)HTML");
 replace("</body>",R"HTML(<script>
 const projectKey=document.documentElement.dataset.project;
 if(projectKey)document.getElementById(projectKey).classList.add('selected');
 </script><script type="module" src="./portfolio.js"></script></body>)HTML");
 auto logo=page.find("<header>"); 
 page.replace(logo,page.find("</header>") + 9 - logo,read("header.html"));
 auto portrait=page.find("<img ",page.find("class=\"bio\""));
 string photo=page.substr(portrait,page.find(">",portrait)-portrait+1);
 page.erase(portrait,photo.size());
 replace("@PHOTO@",photo);
 auto exp=page.find("<section id=\"experience\"");
 string training=page.substr(exp,page.find("</section>",exp)+10-exp);
 page.erase(exp,training.size());
 page.insert(page.find("<section id=\"projects\""),training);
 replace("Featured builds.","Interactive projects");
 replace("Who I am","About me");
 replace("About me · Abuja, Nigeria","Bus B · About");
 replace("Featured projects","Bus D · Projects");

 replace("Get in touch","Contact");
 replace("<section id=\"experience\">",R"HTML(<section id="experience"><div class="eyebrow">Bus C · Experience</div>)HTML");
 replace("<section id=\"contact\">",R"HTML(<section id="contact"><div class="eyebrow">Bus E · Contact</div>)HTML");
 auto gallery=page.find("<section id=\"projects\"");
 auto limit=page.find("</section>",gallery)+10;
 string grid=page.substr(gallery,limit-gallery);
 page.erase(gallery,limit-gallery);
 replace("<main>","<main>"+read("film.html")+grid);
 replace("Interactive projects","Selected work <em>2024–2026</em>");
 replace("<div class=\"eyebrow\">Bus D · Projects</div>","");
 replace("Bus B · About","About");
 replace("Bus C · Experience","Training");
 replace("Bus E · Contact","Abuja, Nigeria");
 replace("Fourth year · Electrical Engineering <b>Bus A</b>","Fourth year · Electrical Engineering");
 replace("<h1>Davis Etieno</h1>","<h2>Davis Etieno Idorenyin</h2>");
 auto bio=page.find("<section id=\"about\" class=\"bio\"");
 string story=page.substr(bio,page.find("</section>",bio)+10-bio);
 page.erase(bio,story.size());
 story.replace(story.find("id=\"about\""),10,"id=\"story\"");
 page.insert(page.find("<section class=\"opening\">"),story);
 replace("Selected projects: 2024–present","Selected projects: 2024–2026");
 cout<<page;
}
