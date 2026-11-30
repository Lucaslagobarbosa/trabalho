const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../js/structures.js'), 'utf8');
const sandbox = {}; vm.runInNewContext(source + '\nglobalThis.Structures={HashTable,MinHeap,AVLTree};', sandbox);
const {HashTable,MinHeap,AVLTree}=sandbox.Structures;
// Tabela hash: inserção, colisão, atualização, busca e remoção.
const hash=new HashTable(3);hash.set(1,'um');hash.set(4,'quatro');hash.set(1,'UM');assert.equal(hash.get(1),'UM');assert.equal(hash.get(4),'quatro');assert.equal(hash.size,2);assert.equal(hash.delete(4),true);assert.equal(hash.has(4),false);
// Heap mínimo: prioridade e desempates definidos pelo comparador.
const heap=new MinHeap((a,b)=>a.priority-b.priority||a.arrival-b.arrival||a.id-b.id);heap.push({id:3,priority:2,arrival:10});heap.push({id:2,priority:1,arrival:20});heap.push({id:1,priority:1,arrival:10});assert.equal(heap.pop().id,1);assert.equal(heap.pop().id,2);assert.equal(heap.pop().id,3);assert.equal(heap.pop(),null);
// AVL: busca, percurso ordenado e balanceamento após inserções ascendentes.
const avl=new AVLTree((a,b)=>a-b);for(let i=1;i<=100;i++)avl.insert(i,`v${i}`);assert.equal(avl.size,100);assert.equal(avl.get(73),'v73');assert.deepEqual(Array.from(avl.inOrder()).map(x=>x.slice(1)).map(Number),Array.from({length:100},(_,i)=>i+1));
function height(n){return n?1+Math.max(height(n.left),height(n.right)):0;}function balanced(n){if(!n)return true;return Math.abs(height(n.left)-height(n.right))<=1&&balanced(n.left)&&balanced(n.right);}assert.equal(balanced(avl.root),true);
console.log('OK: 3 estruturas de dados testadas com sucesso.');
