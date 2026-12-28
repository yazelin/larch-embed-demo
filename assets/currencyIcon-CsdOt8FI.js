const n=a=>/^(https?:|data:image\/|blob:|\/)/.test(a||""),e=a=>a.icon&&!n(a.icon)?`${a.icon} ${a.name}`:a.name;export{n as a,e as c};
