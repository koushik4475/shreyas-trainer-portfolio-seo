import {mkdirSync,cpSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {dirname} from 'node:path'

const site = new URL(process.env.SITE_URL || process.env.URL || 'http://localhost:8080').origin
rmSync('dist',{recursive:true,force:true})
for (const path of ["index.html","about/index.html","coaching/index.html","work/index.html","cv/index.html","contact/index.html","404.html","robots.txt","sitemap.xml"]) {
  mkdirSync(dirname('dist/'+path), {recursive:true})
  const source = readFileSync(path,'utf8')
  writeFileSync('dist/'+path, source.replaceAll('__SITE_URL__',site))
}
for(const path of ['images','styles.css','motion.js','mark.svg','cv/Shreyas-Subramanya-Swamy-KB-Resume.pdf']){
  cpSync(path,'dist/'+path,{recursive:true})
}
