/* Estruturas implementadas manualmente para o trabalho SIGAE WEB. */
class HashTable {
  constructor(size = 31) { this.buckets = Array.from({length:size},()=>[]); this.size=0; }
  hash(key) { let h=0; for (const c of String(key)) h=(h*31+c.charCodeAt(0))>>>0; return h%this.buckets.length; }
  set(key,value) { const bucket=this.buckets[this.hash(key)], i=bucket.findIndex(x=>x.key===String(key)); if(i>=0) bucket[i].value=value; else {bucket.push({key:String(key),value});this.size++;} }
  get(key) { const item=this.buckets[this.hash(key)].find(x=>x.key===String(key)); return item?item.value:null; }
  has(key) { return this.get(key)!==null; }
  delete(key) { const b=this.buckets[this.hash(key)],i=b.findIndex(x=>x.key===String(key)); if(i<0)return false;b.splice(i,1);this.size--;return true; }
  values() { return this.buckets.flatMap(b=>b.map(x=>x.value)); }
}
class MinHeap {
  constructor(compare) { this.items=[]; this.compare=compare; }
  get size(){return this.items.length;}
  peek(){return this.items[0]||null;}
  push(value){this.items.push(value);let i=this.items.length-1;while(i>0){const p=Math.floor((i-1)/2);if(this.compare(this.items[i],this.items[p])>=0)break;[this.items[i],this.items[p]]=[this.items[p],this.items[i]];i=p;}}
  pop(){if(!this.items.length)return null;const root=this.items[0],last=this.items.pop();if(this.items.length){this.items[0]=last;let i=0;while(true){let l=i*2+1,r=l+1,s=i;if(l<this.items.length&&this.compare(this.items[l],this.items[s])<0)s=l;if(r<this.items.length&&this.compare(this.items[r],this.items[s])<0)s=r;if(s===i)break;[this.items[i],this.items[s]]=[this.items[s],this.items[i]];i=s;}}return root;}
  toSortedArray(){return [...this.items].sort(this.compare);}
}
class AVLNode { constructor(key,value){this.key=key;this.value=value;this.left=null;this.right=null;this.height=1;} }
class AVLTree {
  constructor(compare=(a,b)=>a-b){this.root=null;this.compare=compare;this.size=0;}
  height(n){return n?n.height:0;} update(n){n.height=1+Math.max(this.height(n.left),this.height(n.right));return n;} balance(n){return n?this.height(n.left)-this.height(n.right):0;}
  rotateRight(y){const x=y.left,t=x.right;x.right=y;y.left=t;this.update(y);return this.update(x);}
  rotateLeft(x){const y=x.right,t=y.left;y.left=x;x.right=t;this.update(x);return this.update(y);}
  insert(key,value){let added=false;const rec=n=>{if(!n){added=true;return new AVLNode(key,value);}const c=this.compare(key,n.key);if(c<0)n.left=rec(n.left);else if(c>0)n.right=rec(n.right);else{n.value=value;return n;}this.update(n);const b=this.balance(n);if(b>1&&this.compare(key,n.left.key)<0)return this.rotateRight(n);if(b< -1&&this.compare(key,n.right.key)>0)return this.rotateLeft(n);if(b>1&&this.compare(key,n.left.key)>0){n.left=this.rotateLeft(n.left);return this.rotateRight(n);}if(b< -1&&this.compare(key,n.right.key)<0){n.right=this.rotateRight(n.right);return this.rotateLeft(n);}return n;};this.root=rec(this.root);if(added)this.size++;}
  get(key){let n=this.root;while(n){const c=this.compare(key,n.key);if(c===0)return n.value;n=c<0?n.left:n.right;}return null;}
  inOrder(){const out=[];const walk=n=>{if(!n)return;walk(n.left);out.push(n.value);walk(n.right);};walk(this.root);return out;}
}
