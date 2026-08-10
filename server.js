const express=require("express"),multer=require("multer"),fs=require("fs"),path=require("path"),crypto=require("crypto");
const app=express(),PORT=process.env.PORT||3000,ADMIN_PASSWORD=process.env.ADMIN_PASSWORD||"change-me-before-launch";
const storageRoot=process.env.RAILWAY_VOLUME_MOUNT_PATH || process.env.DATA_DIR || path.join(__dirname,"runtime-data");
const uploads=path.join(storageRoot,"uploads");
const dataDir=path.join(storageRoot,"data");
fs.mkdirSync(uploads,{recursive:true});
fs.mkdirSync(dataDir,{recursive:true});
const upload=multer({dest:uploads,limits:{fileSize:10*1024*1024,files:8}});
const db=path.join(dataDir,"quotes.json");
if(!fs.existsSync(db))fs.writeFileSync(db,"[]");
app.use(express.json());app.get("/health",(req,res)=>res.status(200).json({ok:true}));app.use(express.static(path.join(__dirname,"public")));
function read(){return JSON.parse(fs.readFileSync(db,"utf8"))}function write(x){fs.writeFileSync(db,JSON.stringify(x,null,2))}
function auth(req,res,next){if(req.headers["x-admin-password"]!==ADMIN_PASSWORD)return res.status(401).json({error:"Unauthorized"});next()}
app.post("/api/quotes",upload.array("photos",8),(req,res)=>{const all=read();const q={id:crypto.randomUUID(),createdAt:new Date().toISOString(),status:"new",quoteAmount:"",adminNotes:"",...req.body,photos:(req.files||[]).map(f=>({stored:f.filename,original:f.originalname}))};all.unshift(q);write(all);res.json({ok:true,id:q.id})});
app.get("/api/admin/quotes",auth,(req,res)=>res.json(read()));
app.patch("/api/admin/quotes/:id",auth,(req,res)=>{const all=read(),i=all.findIndex(x=>x.id===req.params.id);if(i<0)return res.status(404).json({error:"Not found"});all[i]={...all[i],...req.body,id:all[i].id};write(all);res.json(all[i])});
app.get("/admin",(req,res)=>res.sendFile(path.join(__dirname,"admin","index.html")));
app.listen(PORT,()=>console.log(`Hernandez Hauling running at http://localhost:${PORT}`));
