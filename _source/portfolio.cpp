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
 replace("</style>",read("theme.css")+"</style>");
 replace("<a href=\"#about\">About</a>","");
 auto start=page.find("<section class=\"intro\">"), scope=page.find("<div class=\"scope\">",start), end=page.find("</section>",scope);
 string wave=page.substr(scope,end-scope);
 page.replace(start,end+10-start,read("opening.html"));
 replace("@BOARD@",read("board.b64"));
 replace("<section id=\"projects\"><h2>Interactive projects</h2>","<section id=\"projects\"><div class=\"eyebrow\">Featured projects</div><h2>Featured builds.</h2>");
 replace("<section id=\"experience\">",wave+"<section id=\"experience\">");
 cout<<page;
}
