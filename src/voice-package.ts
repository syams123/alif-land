// A portable uncompressed ZIP; paths are relative to the repository root.
export async function makeVoiceZip(files:{name:string,b:Blob}[]){
 const parts:BlobPart[]=[],central:BlobPart[]=[];let offset=0,cs=0;
 const crc=(a:Uint8Array)=>{let c=0xffffffff;for(const b of a){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0};
 for(const f of files){const n=new TextEncoder().encode(f.name),a=new Uint8Array(await f.b.arrayBuffer()),sum=crc(a);
 const h=new Uint8Array(30),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint32(14,sum,true);v.setUint32(18,a.length,true);v.setUint32(22,a.length,true);v.setUint16(26,n.length,true);
 const c=new Uint8Array(46),w=new DataView(c.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint32(16,sum,true);w.setUint32(20,a.length,true);w.setUint32(24,a.length,true);w.setUint16(28,n.length,true);w.setUint32(42,offset,true);parts.push(h,n,a);central.push(c,n);offset+=h.length+n.length+a.length;cs+=c.length+n.length;}
 const end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,cs,true);v.setUint32(16,offset,true);return new Blob([...parts,...central,end],{type:'application/zip'});
}
