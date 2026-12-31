import{parentPort as Y,workerData as Ie}from"node:worker_threads";function fe(a){return{clock_time_get(o,i,u){let c=a(),l=new DataView(c.buffer);if(o===0||o===1){let f=BigInt(Date.now())*1000000n;return l.setBigUint64(u,f,!0),0}return 52},fd_write(o,i,u,c){let l=a(),f=new DataView(l.buffer),h=new Uint8Array(l.buffer),_=0;if(o!==1&&o!==2)return 8;for(let g=0;g<u;g++){let y=f.getUint32(i+g*8,!0),O=f.getUint32(i+g*8+4,!0),I=h.slice(y,y+O),w=new TextDecoder().decode(I);o===1?typeof process<"u"&&process.stdout?process.stdout.write(w):console.log(w):typeof process<"u"&&process.stderr?process.stderr.write(w):console.error(w),_+=O}return f.setUint32(c,_,!0),0},fd_close(o){return 52},fd_fdstat_get(o,i){let u=a(),c=new DataView(u.buffer);return o===1||o===2?(c.setUint8(i,2),c.setUint16(i+2,0,!0),c.setBigUint64(i+8,0n,!0),c.setBigUint64(i+16,0n,!0),0):8},fd_seek(o,i,u,c){return 52},random_get(o,i){let u=a(),c=new Uint8Array(u.buffer,o,i);if(typeof crypto<"u"&&crypto.getRandomValues)crypto.getRandomValues(c);else for(let l=0;l<i;l++)c[l]=Math.floor(Math.random()*256);return 0}}}var Pe=new TextDecoder;function qe(a,e){let t=new Uint8Array(a.buffer),r=e;for(;t[r]!==0;)r++;if(r===e)return{};let s=Pe.decode(t.slice(e,r)),n={};for(let o of s.split(`
`)){let i=o.indexOf("=");i>0&&(n[o.slice(0,i)]=o.slice(i+1))}return n}function Te(a,e){let t=`qjs_ext_${a.name.replace(/-/g,"_")}_versions`,r=a.instance.exports[t];if(typeof r!="function")return;let s=r();if(s!==0)return qe(e,s)}function B(a,e){let t=0,r=0;for(;e.value<a.length;){let s=a[e.value++];if(t|=(s&127)<<r,(s&128)===0)break;r+=7}return t}function Ne(a){let e=WebAssembly.Module.customSections(a,"dylink.0");if(e.length===0)return null;let t=new Uint8Array(e[0]),r={value:0},s={memorySize:0,memoryAlignment:0,tableSize:0,tableAlignment:0,needed:[]};for(;r.value<t.length;){let n=B(t,r),o=B(t,r),i=r.value+o;if(n===1)s.memorySize=B(t,r),s.memoryAlignment=B(t,r),s.tableSize=B(t,r),s.tableAlignment=B(t,r);else if(n===2){let u=B(t,r);for(let c=0;c<u;c++){let l=B(t,r),f=new TextDecoder().decode(t.slice(r.value,r.value+l));r.value+=l,s.needed.push(f)}}r.value=i}return s}async function re(a,e,t,r,s,n){let o;a.wasm instanceof WebAssembly.Module?o=a.wasm:o=await WebAssembly.compile(a.wasm);let i=Ne(o);if(!i)throw new Error(`Extension "${a.name}" is not a WASM shared library (missing dylink.0 section)`);let u=e.memory,c=e.__indirect_function_table,l=e.__stack_pointer,f=e.malloc;if(!u)throw new Error("Main module does not export memory");if(!c)throw new Error("Main module does not export __indirect_function_table");if(!f)throw new Error("Main module does not export malloc");let h,_;if(n)h=n.memoryBase,_=n.tableBase;else if(i.memorySize>0){if(h=f(i.memorySize),h===0)throw new Error(`Failed to allocate ${i.memorySize} bytes for extension "${a.name}"`);new Uint8Array(u.buffer,h,i.memorySize).fill(0)}else h=0;n?(_=n.tableBase,_+i.tableSize>c.length&&c.grow(_+i.tableSize-c.length)):(_=c.length,i.tableSize>0&&c.grow(i.tableSize));let g=WebAssembly.Module.imports(o),y={env:{},"GOT.mem":{},"GOT.func":{}};if(g.some(p=>p.module==="wasi_snapshot_preview1")){let p=a.wasi&&s?a.wasi(s):void 0;y.wasi_snapshot_preview1={...t,...p,...r}}let I=new Set(WebAssembly.Module.exports(o).filter(p=>p.kind==="function").map(p=>p.name)),w=new Set;for(let p of g)if(p.module==="env"){if(p.name==="memory"&&p.kind==="memory")y.env.memory=u;else if(p.name==="__indirect_function_table"&&p.kind==="table")y.env.__indirect_function_table=c;else if(p.name==="__memory_base"&&p.kind==="global")y.env.__memory_base=new WebAssembly.Global({value:"i32",mutable:!1},h);else if(p.name==="__table_base"&&p.kind==="global")y.env.__table_base=new WebAssembly.Global({value:"i32",mutable:!1},_);else if(p.name==="__stack_pointer"&&p.kind==="global")y.env.__stack_pointer=l;else if(p.kind==="function"){let P=e[p.name];P&&typeof P=="function"?y.env[p.name]=P:(w.add(p.name),y.env[p.name]=()=>{throw new Error(`Extension "${a.name}" called unresolved symbol: env.${p.name}`)})}else if(p.kind==="global"){let P=e[p.name];P instanceof WebAssembly.Global?y.env[p.name]=P:y.env[p.name]=new WebAssembly.Global({value:"i32",mutable:!0},0)}}else if(p.module==="GOT.mem"&&p.kind==="global")y["GOT.mem"][p.name]=new WebAssembly.Global({value:"i32",mutable:!0},0);else if(p.module==="GOT.func"&&p.kind==="global"){let P=e[p.name];if(P&&typeof P=="function"){let H=c.length;c.grow(1),c.set(H,P),y["GOT.func"][p.name]=new WebAssembly.Global({value:"i32",mutable:!0},H)}else y["GOT.func"][p.name]=new WebAssembly.Global({value:"i32",mutable:!0},0)}let k=[...w].filter(p=>I.has(p)),q={};for(let p of k){let P={target:null};q[p]=P,y.env[p]=(...H)=>{if(!P.target)throw new Error(`Extension "${a.name}" called unresolved symbol during init: env.${p}`);return P.target(...H)}}let v=await WebAssembly.instantiate(o,y),b=v.exports;for(let p of k){let P=b[p];typeof P=="function"&&(q[p].target=P)}typeof b.__wasm_apply_data_relocs=="function"&&b.__wasm_apply_data_relocs(),typeof b.__wasm_call_ctors=="function"&&b.__wasm_call_ctors();let W=a.initFn??`qjs_ext_${a.name.replace(/-/g,"_")}_init`,$={name:a.name,module:o,instance:v,dylink:i,memoryBase:h,tableBase:_,initFn:W};return $.versions=Te($,u),$}function me(a,e){let t=a.instance.exports[a.initFn];if(typeof t!="function")throw new Error(`Extension "${a.name}" does not export init function "${a.initFn}"`);let r=e.qjs_get_context_ptr(),s=e.qjs_get_runtime_ptr(),n=t(r,s);if(n!==0)throw new Error(`Extension "${a.name}" init function returned error code ${n}`)}async function he(a,e,t,r,s,n){let o=[];for(let i of e){let u=a.find(l=>l.name===i.name);if(!u)throw new Error(`Extension "${i.name}" required by snapshot but not provided`);let c=await re(u,t,r,s,n,{memoryBase:i.memoryBase,tableBase:i.tableBase});c.initFn=i.initFn,o.push(c)}return o}var ge="3.6.2";var F=function(a,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var r,s;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");r=e[Symbol.asyncDispose]}if(r===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");r=e[Symbol.dispose],t&&(s=r)}if(typeof r!="function")throw new TypeError("Object not disposable.");s&&(r=function(){try{s.call(this)}catch(n){return Promise.reject(n)}}),a.stack.push({value:e,dispose:r,async:t})}else t&&a.stack.push({async:!0});return e},L=function(a){return function(e){function t(o){e.error=e.hasError?new a(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var r,s=0;function n(){for(;r=e.stack.pop();)try{if(!r.async&&s===1)return s=0,e.stack.push(r),Promise.resolve().then(n);if(r.dispose){var o=r.dispose.call(r.value);if(r.async)return s|=2,Promise.resolve(o).then(n,function(i){return t(i),n()})}else s|=1}catch(i){t(i)}if(s===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return n()}}(typeof SuppressedError=="function"?SuppressedError:function(a,e,t){var r=new Error(t);return r.name="SuppressedError",r.error=a,r.suppressed=e,r}),X=512*1024;var se=1363825491,ne=2,Q=24,Z=class a{exports;module;instance;encoder=new TextEncoder;decoder=new TextDecoder;disposed=!1;hostCallbacks=new Map;nextInternalId=1;interruptHandler=null;unhandledRejectionHandler=null;moduleNormalizeHandler=null;moduleLoadHandler=null;timezoneOffsetHandler=null;_global=null;_versions=null;_undefined=null;_null=null;_true=null;_false=null;_ownedHandles=new Set;_activeScope=null;loadedExtensions=[];constructor(e){this.module=e,this.instance=null,this.exports=null}setInstance(e){this.instance=e,this.exports=e.exports}get versions(){if(this.assertNotDisposed(),!this._versions){let e={"quickjs-wasi":ge,quickjs:this.readCString(this.exports.qjs_get_quickjs_version())};for(let t of this.loadedExtensions)t.versions&&Object.assign(e,t.versions);this._versions=e}return this._versions}get global(){return this._global||(this._global=new m(this,this.exports.qjs_get_global(),!0)),this._global}get undefined(){return this._undefined||(this._undefined=new m(this,this.exports.qjs_get_undefined(),!0)),this._undefined}get null(){return this._null||(this._null=new m(this,this.exports.qjs_get_null(),!0)),this._null}get true(){return this._true||(this._true=new m(this,this.exports.qjs_get_true(),!0)),this._true}get false(){return this._false||(this._false=new m(this,this.exports.qjs_get_false(),!0)),this._false}static async create(e){let t=a.normalizeOptions(e),r=await a.resolveModule(t.wasm),s=new a(r),{instance:n,wasiBuiltins:o,wasiUserOverrides:i,memoryProxy:u}=await a.instantiate(r,s,t.wasi);if(s.setInstance(n),s.exports._initialize(),(t.intrinsics!==void 0?s.exports.qjs_init2(t.intrinsics):s.exports.qjs_init())!==0)throw new Error("Failed to initialize QuickJS runtime");if(t.extensions){let l=n.exports;for(let f of t.extensions){let h=await re(f,l,o,i,u);s.loadedExtensions.push(h),me(h,l)}}return a.applyLimits(s,t),s}static async restore(e,t){let r=a.normalizeOptions(t),s=await a.resolveModule(r.wasm),n=new a(s),{instance:o,wasiBuiltins:i,wasiUserOverrides:u,memoryProxy:c}=await a.instantiate(s,n,r.wasi);n.setInstance(o);let l=o.exports,f=n.exports.memory,h=f.buffer.byteLength/65536,_=Math.ceil(e.memory.byteLength/65536);if(_>h&&f.grow(_-h),e.extensions.length>0){let y=r.extensions??[];n.loadedExtensions=await he(y,e.extensions,l,i,u,c)}return new Uint8Array(f.buffer).set(e.memory),n.exports.qjs_set_runtime_and_context(e.runtimePtr,e.contextPtr),n.exports.__stack_pointer.value=e.stackPointer,a.applyLimits(n,r),n}static serializeSnapshot(e){let t=new TextEncoder,r=4,s=[],n=[];for(let f of e.extensions){let h=t.encode(f.name),_=t.encode(f.initFn);s.push(h),n.push(_),r+=4+h.length+4+4+4+_.length}let o=Q+r+e.memory.byteLength,i=new ArrayBuffer(o),u=new DataView(i),c=new Uint8Array(i);u.setUint32(0,se,!1),u.setUint8(4,ne),u.setUint32(8,e.memory.byteLength,!0),u.setUint32(12,e.stackPointer,!0),u.setUint32(16,e.runtimePtr,!0),u.setUint32(20,e.contextPtr,!0);let l=Q;u.setUint32(l,e.extensions.length,!0),l+=4;for(let f=0;f<e.extensions.length;f++){let h=e.extensions[f],_=s[f],g=n[f];u.setUint32(l,_.length,!0),l+=4,c.set(_,l),l+=_.length,u.setUint32(l,h.memoryBase,!0),l+=4,u.setUint32(l,h.tableBase,!0),l+=4,u.setUint32(l,g.length,!0),l+=4,c.set(g,l),l+=g.length}return c.set(e.memory,l),c}static deserializeSnapshot(e){if(e.length<Q)throw new Error("Invalid snapshot: too small");let t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=t.getUint32(0,!1);if(r!==se)throw new Error(`Invalid snapshot: bad magic (expected 0x${se.toString(16)}, got 0x${r.toString(16)})`);let s=t.getUint8(4);if(s!==ne&&s!==1)throw new Error(`Unsupported snapshot version: ${s} (expected ${ne})`);let n=t.getUint32(8,!0),o=t.getUint32(12,!0),i=t.getUint32(16,!0),u=t.getUint32(20,!0),c=[],l=Q;if(s>=2){let _=t.getUint32(24,!0),g=28,y=new TextDecoder;for(let O=0;O<_;O++){let I=t.getUint32(g,!0);g+=4;let w=y.decode(e.slice(g,g+I));g+=I;let k=t.getUint32(g,!0);g+=4;let q=t.getUint32(g,!0);g+=4;let v=t.getUint32(g,!0);g+=4;let b=y.decode(e.slice(g,g+v));g+=v,c.push({name:w,memoryBase:k,tableBase:q,initFn:b})}l=g}let f=l+n;if(e.length<f)throw new Error(`Invalid snapshot: expected ${f} bytes, got ${e.length}`);return{memory:e.slice(l,l+n),stackPointer:o,runtimePtr:i,contextPtr:u,extensions:c}}static normalizeOptions(e){if(!e)return{wasm:void 0};if(e instanceof WebAssembly.Module)return{wasm:e};if(typeof e=="object"&&("wasm"in e||"wasi"in e||"memoryLimit"in e||"maxStackSize"in e||"interruptHandler"in e||"onUnhandledRejection"in e||"moduleLoader"in e||"intrinsics"in e||"extensions"in e||"timezoneOffset"in e)){let t=e;if(t.maxStackSize!==void 0&&(!Number.isInteger(t.maxStackSize)||t.maxStackSize<0||t.maxStackSize>X))throw new RangeError(`maxStackSize must be an integer between 0 and ${X}`);return t}return{wasm:e}}static applyLimits(e,t){t.memoryLimit!==void 0&&e.exports.qjs_set_memory_limit(t.memoryLimit),t.maxStackSize!==void 0&&e.exports.qjs_set_max_stack_size(t.maxStackSize),t.interruptHandler&&(e.interruptHandler=t.interruptHandler,e.exports.qjs_set_interrupt_handler(1)),t.onUnhandledRejection&&(e.unhandledRejectionHandler=t.onUnhandledRejection,e.exports.qjs_set_promise_rejection_handler(1)),t.moduleLoader&&(e.moduleLoadHandler=t.moduleLoader.load,e.moduleNormalizeHandler=t.moduleLoader.normalize??null,e.exports.qjs_set_module_loader(1));let r=t.timezoneOffset;if(typeof r=="function")e.timezoneOffsetHandler=s=>-r(s)*60;else if(typeof r=="number"){let s=-r*60;e.timezoneOffsetHandler=()=>s}else e.timezoneOffsetHandler=s=>-new Date(s*1e3).getTimezoneOffset()*60}static async resolveModule(e){if(e instanceof WebAssembly.Module)return e;if(e)return WebAssembly.compile(e);throw new TypeError("QuickJS: `wasm` option is required. Provide WASM bytes or a compiled `WebAssembly.Module`. The binary is shipped at `quickjs-wasi/quickjs.wasm` and can be loaded via your environment's preferred mechanism (e.g. `fetch()`, `node:fs/promises`, or a bundler import like Vite's `?url`).")}static async instantiate(e,t,r){let s=null,n=new Proxy({},{get(w,k){return s[k]}}),o=fe(()=>s),i=r?r(n):void 0,u={...o,...i},c=(w,k,q,v,b)=>t.handleHostCall(w,k,q,v,b),l=()=>t.interruptHandler&&t.interruptHandler()?1:0,f=(w,k,q)=>{if(!t.unhandledRejectionHandler){t.exports.qjs_free_value(w),t.exports.qjs_free_value(k);return}let v=new m(t,w),b=new m(t,k);try{t.unhandledRejectionHandler(v,b,q!==0)}finally{v.dispose(),b.dispose()}},h=w=>{let k=t.newError(w instanceof Error?w:String(w));t.exports.qjs_throw(k.ptr),k.dispose()},_=(w,k)=>{if(typeof w=="string")return w;let q=w!==null&&typeof w=="object"&&typeof w.then=="function"?"a Promise":`type ${typeof w}`;throw new TypeError(`moduleLoader.${k} must synchronously return a string (got ${q}). Async module loading is not supported. Pre-fetch module sources instead (see the "ES Modules" section of the quickjs-wasi README).`)},g=(w,k)=>{if(!t.moduleNormalizeHandler){let b=t.readCString(k);return t.writeString(b).ptr}let q=t.readCString(w),v=t.readCString(k);try{let b=_(t.moduleNormalizeHandler(q,v),"normalize");return t.writeString(b).ptr}catch(b){return h(b),0}},y=(w,k)=>{if(!t.moduleLoadHandler)return 0;let q=t.readCString(w);try{let v=_(t.moduleLoadHandler(q),"load"),{ptr:b,len:W}=t.writeString(v);return new Uint32Array(t.exports.memory.buffer,k,1)[0]=W,b}catch(v){return h(v),0}},O=(w,k)=>{let q=Number(BigInt(w)<<32n|BigInt(k>>>0));return t.timezoneOffsetHandler?t.timezoneOffsetHandler(q):0},I=await WebAssembly.instantiate(e,{env:{host_call:c,host_interrupt:l,host_promise_rejection:f,host_module_normalize:g,host_module_load:y,host_get_timezone_offset:O},wasi_snapshot_preview1:u});return s=I.exports.memory,{instance:I,wasiBuiltins:o,wasiUserOverrides:i,memoryProxy:n}}handleHostCall(e,t,r,s,n){let o=this.decoder.decode(new Uint8Array(this.exports.memory.buffer,e,t)),i=this.hostCallbacks.get(o);if(!i){let l=this.newError(`Host callback "${o}" is not registered: it was unregistered, its ephemeral function handle was disposed, or it was never re-registered after a snapshot restore.`);return this.exports.qjs_throw(l.ptr),l.dispose(),0}let u=new m(this,r,!1,!0),c=[];if(s>0&&n!==0){let l=new DataView(this.exports.memory.buffer);for(let f=0;f<s;f++){let h=l.getUint32(n+f*4,!0);c.push(new m(this,h,!1,!0))}}try{let l=i.call(u,...c);return this.exports.qjs_dup_value(l.ptr)}catch(l){let f=this.newError(l instanceof Error?l:String(l));return this.exports.qjs_throw(f.ptr),f.dispose(),0}}writeString(e){let t=Re(e),r=this.exports.wasm_malloc(t.length+1);if(r===0)throw new Error("wasm_malloc failed");let s=new Uint8Array(this.exports.memory.buffer);return s.set(t,r),s[r+t.length]=0,{ptr:r,len:t.length}}readCString(e){let t=new Uint8Array(this.exports.memory.buffer),r=e;for(;t[r]!==0;)r++;return this.decoder.decode(t.slice(e,r))}throwIfException(e){if(this.exports.qjs_is_exception(e.ptr)!==0){let t=this.getException();throw e.dispose(),this._ownedHandles.add(t),new U(t)}return e}evalCode(e,t="<eval>",r=0){this.assertNotDisposed();let s=this.writeString(e),n=this.writeString(t),o=this.exports.qjs_eval(s.ptr,s.len,n.ptr,r);return this.exports.wasm_free(s.ptr),this.exports.wasm_free(n.ptr),this.throwIfException(new m(this,o))}compile(e,t="<compile>",r=0,s=0){this.assertNotDisposed();let n=this.writeString(e),o=this.writeString(t),i=this.exports.wasm_malloc(4),u=this.exports.qjs_compile(n.ptr,n.len,o.ptr,r,s,i);if(this.exports.wasm_free(n.ptr),this.exports.wasm_free(o.ptr),u===0){this.exports.wasm_free(i);let f=this.getException();throw new Error(`Compilation error: ${f.toString()}`)}let c=new Uint32Array(this.exports.memory.buffer,i,1)[0];this.exports.wasm_free(i);let l=new Uint8Array(this.exports.memory.buffer,u,c).slice();return this.exports.wasm_free(u),l}evalBytecode(e){this.assertNotDisposed();let t=this.exports.wasm_malloc(e.byteLength);new Uint8Array(this.exports.memory.buffer,t,e.byteLength).set(e);let r=this.exports.qjs_eval_bytecode(t,e.byteLength);return this.exports.wasm_free(t),this.throwIfException(new m(this,r))}executePendingJobs(){this.assertNotDisposed();let e=0;for(;this.exports.qjs_is_job_pending();){if(this.exports.qjs_execute_pending_job()<0){let r=this.getException();throw new Error(`Job execution error: ${r.toString()}`)}e++}return e}runGC(){this.assertNotDisposed(),this.exports.qjs_run_gc()}get gcThreshold(){return this.assertNotDisposed(),this.exports.qjs_get_gc_threshold()}set gcThreshold(e){this.assertNotDisposed(),this.exports.qjs_set_gc_threshold(e)}getMemoryUsage(){this.assertNotDisposed();let e=this.exports.wasm_malloc(26*8);this.exports.qjs_compute_memory_usage(e);let t=new BigInt64Array(this.exports.memory.buffer,e,26),r={mallocSize:Number(t[0]),mallocLimit:Number(t[1]),memoryUsedSize:Number(t[2]),mallocCount:Number(t[3]),memoryUsedCount:Number(t[4]),atomCount:Number(t[5]),atomSize:Number(t[6]),strCount:Number(t[7]),strSize:Number(t[8]),objCount:Number(t[9]),objSize:Number(t[10]),propCount:Number(t[11]),propSize:Number(t[12]),shapeCount:Number(t[13]),shapeSize:Number(t[14]),jsFuncCount:Number(t[15]),jsFuncSize:Number(t[16]),jsFuncCodeSize:Number(t[17]),jsFuncPc2lineCount:Number(t[18]),jsFuncPc2lineSize:Number(t[19]),cFuncCount:Number(t[20]),arrayCount:Number(t[21]),fastArrayCount:Number(t[22]),fastArrayElements:Number(t[23]),binaryObjectCount:Number(t[24]),binaryObjectSize:Number(t[25])};return this.exports.wasm_free(e),r}getGlobal(){return this.assertNotDisposed(),new m(this,this.exports.qjs_get_global())}newString(e){this.assertNotDisposed();let{ptr:t,len:r}=this.writeString(e),s=this.exports.qjs_new_string(t,r);return this.exports.wasm_free(t),new m(this,s)}newNumber(e){return this.assertNotDisposed(),new m(this,this.exports.qjs_new_number(e))}newBigInt(e){this.assertNotDisposed();let t=Number(e&0xffffffffn),r=Number(e>>32n&0xffffffffn);return new m(this,this.exports.qjs_new_big_int64(t,r))}newObject(){return this.assertNotDisposed(),new m(this,this.exports.qjs_new_object())}newArray(){return this.assertNotDisposed(),new m(this,this.exports.qjs_new_array())}newSymbolFor(e){this.assertNotDisposed();let{ptr:t,len:r}=this.writeString(e),s=new m(this,this.exports.qjs_new_symbol(t,r,1));return this.exports.wasm_free(t),s}newArrayBuffer(e){this.assertNotDisposed();let t=e instanceof ArrayBuffer?new Uint8Array(e):e,r=this.exports.wasm_malloc(t.length);if(r===0)throw new Error("wasm_malloc failed");new Uint8Array(this.exports.memory.buffer).set(t,r);let s=new m(this,this.exports.qjs_new_array_buffer(r,t.length));return this.exports.wasm_free(r),s}newUint8Array(e){this.assertNotDisposed();let t=this.exports.wasm_malloc(e.length);if(t===0)throw new Error("wasm_malloc failed");new Uint8Array(this.exports.memory.buffer).set(e,t);let r=new m(this,this.exports.qjs_new_uint8_array(t,e.length));return this.exports.wasm_free(t),r}getUndefined(){return this.assertNotDisposed(),new m(this,this.exports.qjs_get_undefined())}getNull(){return this.assertNotDisposed(),new m(this,this.exports.qjs_get_null())}getTrue(){return this.assertNotDisposed(),new m(this,this.exports.qjs_get_true())}getFalse(){return this.assertNotDisposed(),new m(this,this.exports.qjs_get_false())}newFunction(e,t){if(this.assertNotDisposed(),this.hostCallbacks.has(e))throw new Error(`Host callback with name "${e}" is already registered`);this.hostCallbacks.set(e,t);let{ptr:r,len:s}=this.writeString(e),n=this.exports.qjs_new_host_function(r,s,0);return this.exports.wasm_free(r),new m(this,n)}withScope(e){this.assertNotDisposed();let t=this._activeScope,r=new Set;this._activeScope=r;let s={escape:n=>(r.delete(n),t?.add(n),n)};try{return e(s)}finally{this._activeScope=t;for(let n of r)n.dispose()}}exportHandle(e){if(this.assertNotDisposed(),e.vm!==this)throw new Error("exportHandle: handle belongs to a different VM");if(e.disposed)throw new Error("exportHandle: handle is disposed");if(e._isBorrowed)throw new Error("exportHandle: cannot export a borrowed handle (host-callback this/argument); its box is freed when the callback returns. dup() it and export the duplicate.");return e.ptr}importHandle(e){if(this.assertNotDisposed(),!Number.isInteger(e)||e<=0||e>=this.exports.memory.buffer.byteLength)throw new Error(`importHandle: invalid token ${e}`);return new m(this,this.exports.qjs_dup_value(e))}newEphemeralFunction(e){this.assertNotDisposed();let t=`__ephemeral:${this.nextInternalId++}`;this.hostCallbacks.set(t,e);let{ptr:r,len:s}=this.writeString(t),n=this.exports.qjs_new_host_function(r,s,0);this.exports.wasm_free(r);let o=new m(this,n);return o._onDispose=()=>{this.hostCallbacks.delete(t)},o}unregisterHostCallback(e){return this.hostCallbacks.delete(e)}newInternalFunction(e,t){this.hostCallbacks.set(e,t);let{ptr:r,len:s}=this.writeString(e),n=this.exports.qjs_new_host_function(r,s,0);return this.exports.wasm_free(r),new m(this,n)}newPromise(){this.assertNotDisposed();let e=this.exports.wasm_malloc(4),t=this.exports.wasm_malloc(4),r=this.exports.qjs_new_promise(e,t),s=new DataView(this.exports.memory.buffer),n=s.getUint32(e,!0),o=s.getUint32(t,!0);this.exports.wasm_free(e),this.exports.wasm_free(t);let i=new m(this,r),u=new m(this,n),c=new m(this,o),l=this;l._ownedHandles.add(u),l._ownedHandles.add(c);let f=null;return{handle:i,get settled(){if(!f){let h;f=new Promise(y=>{h=y});let _=`__settle:${l.nextInternalId++}`,g=l.newInternalFunction(_,()=>(h(),l.hostCallbacks.delete(_),l.undefined));l.promiseThenRaw(i,g,g).dispose(),g.dispose()}return f},resolve(h){l.callFunctionRaw(u,l.undefined,h).dispose(),l._ownedHandles.delete(u),u.dispose()},reject(h){l.callFunctionRaw(c,l.undefined,h).dispose(),l._ownedHandles.delete(c),c.dispose()}}}resolvePromise(e){if(this.assertNotDisposed(),!this.exports.qjs_is_promise(e.ptr))return Promise.resolve({value:e.dup()});let t=this.exports.qjs_promise_state(e.ptr);return t===1?Promise.resolve({value:new m(this,this.exports.qjs_promise_result(e.ptr))}):t===2?Promise.resolve({error:new m(this,this.exports.qjs_promise_result(e.ptr))}):new Promise(r=>{let s=this.nextInternalId++,n=`__onFulfilled:${s}`,o=`__onRejected:${s}`,i=this.newInternalFunction(n,(...c)=>{let l=c[0]?.dup()??this.undefined;return this.hostCallbacks.delete(n),this.hostCallbacks.delete(o),r({value:l}),this.undefined}),u=this.newInternalFunction(o,(...c)=>{let l=c[0]?.dup()??this.undefined;return this.hostCallbacks.delete(n),this.hostCallbacks.delete(o),r({error:l}),this.undefined});this.promiseThenRaw(e,i,u).dispose(),i.dispose(),u.dispose()})}promiseThenRaw(e,t,r){return new m(this,this.exports.qjs_promise_then(e.ptr,t.ptr,r.ptr))}markPromiseHandled(e){this.assertNotDisposed(),this.exports.qjs_promise_mark_as_handled(e.ptr)}callFunction(e,t,...r){return this.throwIfException(this.callFunctionRaw(e,t,...r))}construct(e,...t){this.assertNotDisposed();let r=t.length,s=0;if(r>0){s=this.exports.wasm_malloc(r*4);let o=new DataView(this.exports.memory.buffer);for(let i=0;i<r;i++)o.setUint32(s+i*4,t[i].ptr,!0)}let n=this.exports.qjs_call_constructor(e.ptr,r,s);return s&&this.exports.wasm_free(s),this.throwIfException(new m(this,n))}callFunctionRaw(e,t,...r){this.assertNotDisposed();let s=r.length,n=0;if(s>0){n=this.exports.wasm_malloc(s*4);let i=new DataView(this.exports.memory.buffer);for(let u=0;u<s;u++)i.setUint32(n+u*4,r[u].ptr,!0)}let o=this.exports.qjs_call(e.ptr,t.ptr,s,n);return n&&this.exports.wasm_free(n),new m(this,o)}setProp(e,t,r){if(this.assertNotDisposed(),typeof t=="string"){let{ptr:s}=this.writeString(t);this.exports.qjs_set_prop_string(e.ptr,s,r.ptr),this.exports.wasm_free(s)}else this.exports.qjs_set_prop_value(e.ptr,t.ptr,r.ptr)}defineProp(e,t,r,s){this.assertNotDisposed();let n=0;if(s?.configurable&&(n|=1),s?.writable&&(n|=2),s?.enumerable&&(n|=4),typeof t=="string"){let{ptr:o}=this.writeString(t);this.exports.qjs_define_prop_string(e.ptr,o,r.ptr,n),this.exports.wasm_free(o)}else this.exports.qjs_define_prop_value(e.ptr,t.ptr,r.ptr,n)}getProp(e,t){return this.assertNotDisposed(),new m(this,this.exports.qjs_get_prop_value(e.ptr,t.ptr))}getException(){return this.assertNotDisposed(),new m(this,this.exports.qjs_get_exception())}newError(e){this.assertNotDisposed();let t=this.exports.qjs_new_error(),r=new m(this,t);if(typeof e=="string"){let s=this.newString(e);r.setProp("message",s),s.dispose()}else{let s=this.newString(e.message);if(r.setProp("message",s),s.dispose(),e.name){let n=this.newString(e.name);r.setProp("name",n),n.dispose()}if(e.stack){let n=this.newString(e.stack);r.setProp("stack",n),n.dispose()}}return r}typeof(e){this.assertNotDisposed();let t=this.exports;return t.qjs_is_undefined(e.ptr)?"undefined":t.qjs_is_null(e.ptr)?"object":t.qjs_is_bool(e.ptr)?"boolean":t.qjs_is_number(e.ptr)?"number":t.qjs_is_big_int(e.ptr)?"bigint":t.qjs_is_string(e.ptr)?"string":t.qjs_is_symbol(e.ptr)?"symbol":t.qjs_is_function(e.ptr)?"function":t.qjs_is_object(e.ptr)?"object":"unknown"}dump(e){return this.assertNotDisposed(),this._dump(e,new Map)}_dump(e,t){let r=this.exports;if(!r.qjs_is_undefined(e.ptr)){if(r.qjs_is_null(e.ptr))return null;if(r.qjs_is_bool(e.ptr))return r.qjs_get_bool(e.ptr)!==0;if(r.qjs_is_number(e.ptr))return r.qjs_get_float64(e.ptr);if(r.qjs_is_string(e.ptr))return e.toString();if(r.qjs_is_big_int(e.ptr))return e.toBigInt();if(r.qjs_is_symbol(e.ptr)){let s=r.wasm_malloc(4),n=r.qjs_get_symbol_description(e.ptr,s),i=new DataView(r.memory.buffer).getUint32(s,!0);if(r.wasm_free(s),n===1){let u=new m(this,i),c=u.toString();return u.dispose(),Symbol.for(c)}else if(n===2){new m(this,i).dispose();return}return}if(r.qjs_is_array_buffer(e.ptr))return e.toArrayBuffer();if(r.qjs_is_exception(e.ptr)){let s=this.getException(),n=s.toString();return s.dispose(),new Error(n)}if(!r.qjs_is_function(e.ptr)){if(r.qjs_is_object(e.ptr)){let s=r.qjs_get_value_ptr(e.ptr);if(s){let n=t.get(s);if(n!==void 0)return n}}if(r.qjs_is_object(e.ptr)){let s=r.wasm_malloc(4),n=r.wasm_malloc(4),o=r.wasm_malloc(4),i=r.qjs_get_typed_array_buffer(e.ptr,s,n,o),u=new m(this,i);if(r.qjs_is_exception(u.ptr)===0){let c=new DataView(r.memory.buffer),l=c.getUint32(s,!0),f=c.getUint32(n,!0),h=c.getUint32(o,!0);r.wasm_free(s),r.wasm_free(n),r.wasm_free(o);let _=r.wasm_malloc(4),g=r.qjs_get_array_buffer(u.ptr,_);if(r.wasm_free(_),u.dispose(),g!==0){let y=new Uint8Array(r.memory.buffer,g+l,f).slice();switch(h){case 1:return y;case 2:return new Uint16Array(y.buffer);case 4:return new Uint32Array(y.buffer);case 8:return new Float64Array(y.buffer);default:return y}}}else u.dispose(),r.wasm_free(s),r.wasm_free(n),r.wasm_free(o)}if(r.qjs_is_array(e.ptr)){let s=e.getProp("length"),n=r.qjs_get_float64(s.ptr);s.dispose();let o=[],i=r.qjs_get_value_ptr(e.ptr);i&&t.set(i,o);for(let u=0;u<n;u++){let c=r.qjs_get_prop_uint32(e.ptr,u),l=new m(this,c);o.push(this._dump(l,t)),l.dispose()}return o}if(r.qjs_is_error(e.ptr)){let s=e.getProp("name"),n=e.getProp("message"),o=e.getProp("stack"),i=s.isUndefined?"Error":s.toString(),u=n.isUndefined?"":n.toString(),c=o.isUndefined?void 0:o.toString();s.dispose(),n.dispose(),o.dispose();let l=new Error(u);return l.name=i,c!==void 0&&(l.stack=c),l}if(r.qjs_is_object(e.ptr)){let s=r.qjs_get_own_property_names(e.ptr),n=new m(this,s);if(r.qjs_is_exception(n.ptr)!==0)return n.dispose(),{};let o=n.getProp("length"),i=r.qjs_get_float64(o.ptr);o.dispose();let u={},c=r.qjs_get_value_ptr(e.ptr);c&&t.set(c,u);for(let l=0;l<i;l++){let f=r.qjs_get_prop_uint32(n.ptr,l),h=new m(this,f),_=h.toString();h.dispose();let g=e.getProp(_);u[_]=this._dump(g,t),g.dispose()}return n.dispose(),u}}}}hostToHandle(e){if(this.assertNotDisposed(),e===void 0)return this.undefined;if(e===null)return this.null;if(e===!0)return this.true;if(e===!1)return this.false;if(typeof e=="number")return this.newNumber(e);if(typeof e=="string")return this.newString(e);if(typeof e=="bigint")return this.newBigInt(e);if(typeof e=="symbol"){let t=Symbol.keyFor(e);if(t!==void 0)return this.newSymbolFor(t);throw new Error("Cannot convert local symbol to QuickJS handle. Use Symbol.for() for cross-boundary symbols.")}if(e instanceof Promise){let t=this.newPromise();return e.then(r=>{t.resolve(this.hostToHandle(r)),this.executePendingJobs()},r=>{t.reject(this.hostToHandle(r)),this.executePendingJobs()}),t.handle}if(e instanceof Error)return this.newError(e);if(e instanceof ArrayBuffer)return this.newArrayBuffer(e);if(e instanceof Uint8Array)return this.newUint8Array(e);if(ArrayBuffer.isView(e))return this.newArrayBuffer(new Uint8Array(e.buffer,e.byteOffset,e.byteLength));if(Array.isArray(e)){let t=this.newArray();for(let r=0;r<e.length;r++){let s=this.hostToHandle(e[r]);this.exports.qjs_set_prop_uint32(t.ptr,r,s.ptr),s.dispose()}return t}if(typeof e=="object"&&e!==null){let t=this.newObject();for(let[r,s]of Object.entries(e)){let n=this.hostToHandle(s);t.setProp(r,n),n.dispose()}return t}return this.undefined}snapshot(){return this.assertNotDisposed(),{memory:new Uint8Array(this.exports.memory.buffer).slice(),stackPointer:this.exports.__stack_pointer.value,runtimePtr:this.exports.qjs_get_runtime_ptr(),contextPtr:this.exports.qjs_get_context_ptr(),extensions:this.loadedExtensions.map(e=>({name:e.name,memoryBase:e.memoryBase,tableBase:e.tableBase,initFn:e.initFn}))}}registerHostCallback(e,t){this.hostCallbacks.set(e,t)}dispose(){this.disposed||(this.disposed=!0,this._global=null,this._undefined=null,this._null=null,this._true=null,this._false=null,this._ownedHandles.clear(),this.hostCallbacks.clear(),this._activeScope=null,this.exports=null,this.instance=null,this.module=null)}[Symbol.dispose](){this.dispose()}assertNotDisposed(){if(this.disposed)throw new Error("QuickJS instance has been disposed")}_getExports(){return this.exports}_getMemory(){return this.exports.memory}_writeString(e){return this.writeString(e)}_readCString(e){return this.readCString(e)}};function G(a){return a.includes("\0")||_e.test(a)}var Oe=new TextDecoder,Ce=new TextEncoder,_e=/(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF]))|(?:(?<![\uD800-\uDBFF])[\uDC00-\uDFFF])/;function Re(a){if(!_e.test(a))return Ce.encode(a);let e=[];for(let t=0;t<a.length;t++){let r=a.charCodeAt(t);if(r<128)e.push(r);else if(r<2048)e.push(192|r>>6,128|r&63);else if(r>=55296&&r<=56319&&t+1<a.length){let s=a.charCodeAt(t+1);if(s>=56320&&s<=57343){let n=65536+(r-55296<<10)+(s-56320);e.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|n&63),t++;continue}e.push(224|r>>12,128|r>>6&63,128|r&63)}else e.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(e)}function Ae(a){let e=!1;for(let s=0;s<a.length-1;s++)if(a[s]===237&&a[s+1]>=160&&a[s+1]<=191){e=!0;break}if(!e)return Oe.decode(a);let t="",r=0;for(;r<a.length;){let s=a[r];if(s<128)t+=String.fromCharCode(s),r+=1;else if(s<224)t+=String.fromCharCode((s&31)<<6|a[r+1]&63),r+=2;else if(s<240)t+=String.fromCharCode((s&15)<<12|(a[r+1]&63)<<6|a[r+2]&63),r+=3;else{let n=(s&7)<<18|(a[r+1]&63)<<12|(a[r+2]&63)<<6|a[r+3]&63;t+=String.fromCodePoint(n),r+=4}}return t}var U=class extends Error{handle;#e;#t;#r;constructor(e){let t={stack:[],error:void 0,hasError:!1};try{super(),this.handle=e,delete this.stack;let r=F(t,e.getProp("message"),!1);this.#e=e.getProp("name").consume(s=>s.isUndefined?"Error":s.toString()),this.#t=r.isUndefined?e.toString():r.toString(),this.#r=e.getProp("stack").consume(s=>s.isUndefined?void 0:s.toString())}catch(r){t.error=r,t.hasError=!0}finally{L(t)}}get name(){return this.#e}set name(e){this.#e=e}get message(){return this.#t}set message(e){this.#t=e}get stack(){return this.#r}set stack(e){this.#r=e}dispose(){this.handle.dispose()}[Symbol.dispose](){this.handle.dispose()}},m=class a{vm;ptr;disposed_=!1;singleton;borrowed;_onDispose;constructor(e,t,r=!1,s=!1){this.vm=e,this.ptr=t,this.singleton=r,this.borrowed=s,!r&&!s&&e._activeScope?.add(this)}get _isBorrowed(){return this.borrowed}get disposed(){return this.disposed_}get isUndefined(){return this.vm._getExports().qjs_is_undefined(this.ptr)!==0}get isNull(){return this.vm._getExports().qjs_is_null(this.ptr)!==0}get isBool(){return this.vm._getExports().qjs_is_bool(this.ptr)!==0}get isNumber(){return this.vm._getExports().qjs_is_number(this.ptr)!==0}get isString(){return this.vm._getExports().qjs_is_string(this.ptr)!==0}get isSymbol(){return this.vm._getExports().qjs_is_symbol(this.ptr)!==0}get isBigInt(){return this.vm._getExports().qjs_is_big_int(this.ptr)!==0}get isObject(){return this.vm._getExports().qjs_is_object(this.ptr)!==0}get isArray(){return this.vm._getExports().qjs_is_array(this.ptr)!==0}get isFunction(){return this.vm._getExports().qjs_is_function(this.ptr)!==0}get isError(){return this.vm._getExports().qjs_is_error(this.ptr)!==0}get isPromise(){return this.vm._getExports().qjs_is_promise(this.ptr)!==0}get isArrayBuffer(){return this.vm._getExports().qjs_is_array_buffer(this.ptr)!==0}get isProxy(){return this.vm._getExports().qjs_is_proxy(this.ptr)!==0}get isMap(){return this.vm._getExports().qjs_is_map(this.ptr)!==0}get isSet(){return this.vm._getExports().qjs_is_set(this.ptr)!==0}get isDate(){return this.vm._getExports().qjs_is_date(this.ptr)!==0}get isRegExp(){return this.vm._getExports().qjs_is_regexp(this.ptr)!==0}get isWeakRef(){return this.vm._getExports().qjs_is_weak_ref(this.ptr)!==0}get isWeakMap(){return this.vm._getExports().qjs_is_weak_map(this.ptr)!==0}get isWeakSet(){return this.vm._getExports().qjs_is_weak_set(this.ptr)!==0}get isDataView(){return this.vm._getExports().qjs_is_data_view(this.ptr)!==0}get identity(){return this.vm._getExports().qjs_get_value_ptr(this.ptr)}toBoolean(){return this.vm._getExports().qjs_get_bool(this.ptr)!==0}get classId(){return this.vm._getExports().qjs_get_class_id(this.ptr)}get className(){let e=new a(this.vm,this.vm._getExports().qjs_get_class_name(this.ptr));if(this.vm._getExports().qjs_is_exception(e.ptr)!==0)throw e.dispose(),new U(this.vm.getException());try{return e.isUndefined?void 0:e.toString()}finally{e.dispose()}}get promiseState(){return this.vm._getExports().qjs_promise_state(this.ptr)}get typeof(){return this.vm.typeof(this)}get length(){let e=this.getProp("length"),t=e.toNumber();return e.dispose(),t}get constructorName(){let e=this.getProp("constructor");if(e.isUndefined||e.isNull){e.dispose();return}let t=e.getProp("name");if(e.dispose(),t.isUndefined||t.isNull){t.dispose();return}let r=t.toString();return t.dispose(),r}keys(){let e=this.vm._getExports(),t=e.qjs_get_own_property_names(this.ptr),r=new a(this.vm,t);if(e.qjs_is_exception(r.ptr)!==0)return r.dispose(),[];let s=r.getProp("length"),n=e.qjs_get_float64(s.ptr);s.dispose();let o=[];for(let i=0;i<n;i++){let u=e.qjs_get_prop_uint32(r.ptr,i),c=new a(this.vm,u);o.push(c.toString()),c.dispose()}return r.dispose(),o}getOwnPropertyNames(){let e=this.vm._getExports(),t=e.qjs_get_own_property_names_all(this.ptr),r=new a(this.vm,t);if(e.qjs_is_exception(r.ptr)!==0)return r.dispose(),[];let s=r.getProp("length"),n=e.qjs_get_float64(s.ptr);s.dispose();let o=[];for(let i=0;i<n;i++){let u=e.qjs_get_prop_uint32(r.ptr,i),c=new a(this.vm,u);o.push(c.toString()),c.dispose()}return r.dispose(),o}getOwnPropertyKeys(){let e=this.vm._getExports(),t=e.qjs_get_own_property_keys(this.ptr),r=new a(this.vm,t);if(e.qjs_is_exception(r.ptr)!==0)return r.dispose(),[];let s=r.getProp("length"),n=e.qjs_get_float64(s.ptr);s.dispose();let o=[];for(let i=0;i<n;i++){let u=e.qjs_get_prop_uint32(r.ptr,i),c=new a(this.vm,u);c.isSymbol?o.push(c):(o.push(c.toString()),c.dispose())}return r.dispose(),o}getOwnPropertyDescriptor(e){let t={stack:[],error:void 0,hasError:!1};try{let r=this.vm._getExports(),s,n;typeof e=="string"?(s=this.vm.newString(e),n=s.ptr):n=e.ptr;let o=r.qjs_get_own_property_descriptor(this.ptr,n);if(s?.dispose(),o===0)return;let i=F(t,new a(this.vm,o),!1);if(r.qjs_is_exception(i.ptr)!==0)throw new U(this.vm.getException());let u=i.getProp("enumerable").consume(l=>r.qjs_get_bool(l.ptr)!==0),c=i.getProp("configurable").consume(l=>r.qjs_get_bool(l.ptr)!==0);return i.hasOwnProperty("value")?{value:i.getProp("value"),writable:i.getProp("writable").consume(l=>r.qjs_get_bool(l.ptr)!==0),enumerable:u,configurable:c}:{get:i.getProp("get"),set:i.getProp("set"),enumerable:u,configurable:c}}catch(r){t.error=r,t.hasError=!0}finally{L(t)}}hasOwnProperty(e){if(G(e)){let s={stack:[],error:void 0,hasError:!1};try{let n=F(s,this.vm.newString(e),!1);return this.vm._getExports().qjs_has_own_property_value(this.ptr,n.ptr)===1}catch(n){s.error=n,s.hasError=!0}finally{L(s)}}let{ptr:t}=this.vm._writeString(e),r=this.vm._getExports().qjs_has_own_property(this.ptr,t);return this.vm._getExports().wasm_free(t),r===1}propertyIsEnumerable(e){if(G(e)){let s={stack:[],error:void 0,hasError:!1};try{let n=F(s,this.vm.newString(e),!1);return this.vm._getExports().qjs_property_is_enumerable_value(this.ptr,n.ptr)===1}catch(n){s.error=n,s.hasError=!0}finally{L(s)}}let{ptr:t}=this.vm._writeString(e),r=this.vm._getExports().qjs_property_is_enumerable(this.ptr,t);return this.vm._getExports().wasm_free(t),r===1}getPrototypeOf(){let e=this.vm._getExports().qjs_get_prototype_of(this.ptr);return new a(this.vm,e)}getProxyTarget(){let e=this.vm._getExports().qjs_get_proxy_target(this.ptr),t=new a(this.vm,e);if(this.vm._getExports().qjs_is_exception(t.ptr)!==0)throw t.dispose(),new U(this.vm.getException());return t}getProxyHandler(){let e=this.vm._getExports().qjs_get_proxy_handler(this.ptr),t=new a(this.vm,e);if(this.vm._getExports().qjs_is_exception(t.ptr)!==0)throw t.dispose(),new U(this.vm.getException());return t}getProp(e){if(G(e)){let s={stack:[],error:void 0,hasError:!1};try{let n=F(s,this.vm.newString(e),!1);return this.vm.getProp(this,n)}catch(n){s.error=n,s.hasError=!0}finally{L(s)}}let{ptr:t}=this.vm._writeString(e),r=this.vm._getExports().qjs_get_prop_string(this.ptr,t);return this.vm._getExports().wasm_free(t),new a(this.vm,r)}setProp(e,t){if(G(e)){let s={stack:[],error:void 0,hasError:!1};try{let n=F(s,this.vm.newString(e),!1);this.vm.setProp(this,n,t);return}catch(n){s.error=n,s.hasError=!0}finally{L(s)}}let{ptr:r}=this.vm._writeString(e);this.vm._getExports().qjs_set_prop_string(this.ptr,r,t.ptr),this.vm._getExports().wasm_free(r)}defineProp(e,t,r){let s=0;if(r?.configurable&&(s|=1),r?.writable&&(s|=2),r?.enumerable&&(s|=4),typeof e=="string"){if(G(e)){let o={stack:[],error:void 0,hasError:!1};try{let i=F(o,this.vm.newString(e),!1);this.vm._getExports().qjs_define_prop_value(this.ptr,i.ptr,t.ptr,s);return}catch(i){o.error=i,o.hasError=!0}finally{L(o)}}let{ptr:n}=this.vm._writeString(e);this.vm._getExports().qjs_define_prop_string(this.ptr,n,t.ptr,s),this.vm._getExports().wasm_free(n)}else this.vm._getExports().qjs_define_prop_value(this.ptr,e.ptr,t.ptr,s)}toNumber(){return this.vm._getExports().qjs_get_float64(this.ptr)}toBigInt(){let e=this.vm._getExports(),t=e.wasm_malloc(4),r=e.wasm_malloc(4);if(e.qjs_get_big_int64(this.ptr,t,r)!==0)throw e.wasm_free(t),e.wasm_free(r),new Error("Failed to convert value to BigInt");let n=new DataView(e.memory.buffer),o=n.getUint32(t,!0),i=n.getInt32(r,!0);return e.wasm_free(t),e.wasm_free(r),BigInt(i)<<32n|BigInt(o)}toArrayBuffer(){let e=this.vm._getExports(),t=e.wasm_malloc(4);if(e.qjs_is_array_buffer(this.ptr)){let _=e.qjs_get_array_buffer(this.ptr,t);if(_===0)throw e.wasm_free(t),new Error("Failed to get ArrayBuffer data");let y=new DataView(e.memory.buffer).getUint32(t,!0);return e.wasm_free(t),new Uint8Array(e.memory.buffer,_,y).slice().buffer}e.wasm_free(t);let r=e.wasm_malloc(4),s=e.wasm_malloc(4),n=e.wasm_malloc(4),o=e.qjs_get_typed_array_buffer(this.ptr,r,s,n),i=new a(this.vm,o);if(this.vm._getExports().qjs_is_exception(i.ptr)!==0)throw i.dispose(),e.wasm_free(r),e.wasm_free(s),e.wasm_free(n),new Error("Value is not an ArrayBuffer or typed array");let u=new DataView(e.memory.buffer),c=u.getUint32(r,!0),l=u.getUint32(s,!0);e.wasm_free(r),e.wasm_free(s),e.wasm_free(n);let f=e.wasm_malloc(4),h=e.qjs_get_array_buffer(i.ptr,f);if(e.wasm_free(f),i.dispose(),h===0)throw new Error("Failed to get ArrayBuffer data from typed array");return new Uint8Array(e.memory.buffer,h+c,l).slice().buffer}toUint8Array(){return new Uint8Array(this.toArrayBuffer())}toString(){let e=this.vm._getExports(),t=e.wasm_malloc(4);if(t===0)throw new Error("wasm_malloc failed");try{let r=e.qjs_get_string_len(this.ptr,t);if(r===0)return"<null>";let s=new DataView(e.memory.buffer).getUint32(t,!0),n=new Uint8Array(e.memory.buffer,r,s),o=Ae(n);return e.qjs_free_cstring(r),o}finally{e.wasm_free(t)}}consume(e){try{return e(this)}finally{this.dispose()}}dup(){return new a(this.vm,this.vm._getExports().qjs_dup_value(this.ptr))}dispose(){if(!(this.singleton||this.borrowed)&&!this.disposed_){this.disposed_=!0,this._onDispose?.(),this._onDispose=void 0;let e=this.vm._getExports();e&&e.qjs_free_value(this.ptr)}}[Symbol.dispose](){this.dispose()}};var oe=["image/png","image/jpeg","image/gif","image/webp"],We=new Set(oe);var Ke=Object.freeze({modelOnly:!0}),Ve=Object.freeze({defaultDeferred:!0}),N=Object.freeze({codeBytes:128*1024,memoryBytes:128*1024*1024,workers:4,workerWaitMs:6e4,calls:128,concurrency:4,argumentBytes:256*1024,summaryArgumentBytes:4*1024,resultBytes:1024*1024,totalResultBytes:8*1024*1024,outputBytes:1024*1024,outputItems:1e3,images:8,imageBytes:8*1024*1024,minOutputTokens:200,defaultOutputTokens:1e4,maxOutputTokens:16e3,cellTimeoutMs:30*6e4,defaultYieldMs:3e4,maxYieldMs:6e4,minWaitYieldMs:1e4,maxSyncMs:6e4,lookups:256,cleanupMs:5e3}),ye=Object.freeze({keys:256,keyChars:200,totalBytes:4*1024*1024});var ee=oe,we={calls:`Tool call limit exceeded (${N.calls} per script).`,result:`Cumulative tool result limit exceeded (${N.totalResultBytes/1024/1024} MiB per script).`,output:`Script output limit exceeded (at most ${N.outputItems} items and ${N.outputBytes/1024/1024} MiB per script).`,images:`Script image limit exceeded (${N.images} per script).`,lookups:`Tool discovery limit exceeded (${N.lookups} searchTools, describeTool and describeNamespace calls per script).`},Ge=`Tool result exceeds ${N.resultBytes/1024/1024} MiB. Narrow the request or use pagination.`;function be(a){if(!a||typeof a!="object")return!1;let{kind:e,name:t,query:r,limit:s,namespace:n,format:o}=a;return e==="tool"||e==="namespace"?typeof t=="string":e==="search"&&typeof r=="string"&&Number.isSafeInteger(s)&&(n===void 0||typeof n=="string")&&(o===void 0||o==="compact")}var xe=String.raw`
(bridge, namesJSON, directNamesJSON, catalogJSON, storeJSON, storeError, enableResources, trackToolErrors) => {
  'use strict';
  const parse = JSON.parse;
  const stringify = JSON.stringify;
  const create = Object.create;
  const freeze = Object.freeze;
  const define = Object.defineProperty;
  const hasOwn = Object.hasOwn;
  const PromiseClass = Promise;
  const ErrorClass = Error;
  const StringClass = String;
  const ProxyClass = Proxy;
  const pending = create(null);
  const rejections = new Map();
  // Keep provenance private even if a script edits the Error or replaces built-ins.
  // The empty ID marks tool errors raised before a host call was registered.
  const toolErrors = trackToolErrors ? new WeakMap() : undefined;
  const markToolError = toolErrors?.set.bind(toolErrors);
  const toolError = toolErrors?.get.bind(toolErrors);
  const tools = create(null);
  let sequence = 0;
  const format = value => {
    if (typeof value === 'string') return value;
    return stringify(value, (_key, item) => item instanceof ErrorClass ? {
      name: item.name, message: item.message,
      ...(item.kind === undefined ? {} : {kind: item.kind}),
      ...(item.toolName === undefined ? {} : {toolName: item.toolName}),
      ...(toolError?.(item)?.mcpBusiness && item.detail !== undefined ? {detail: item.detail} : {}),
      ...(item.callId === undefined ? {} : {callId: item.callId})
    } : item);
  };
  const text = value => {
    const rendered = format(value);
    bridge('output', rendered ?? StringClass(value));
  };
  const names = parse(namesJSON);
  const mcpTools = trackToolErrors ? create(null) : undefined;
  const direct = create(null);
  for (const name of parse(directNamesJSON)) direct[name] = true;
  const request = (kind, prepare) => {
    // Count attempts before serialization, even when the caller catches an error.
    const id = ++sequence;
    return new PromiseClass((resolve, reject) => {
      bridge('attempt', id);
      const payload = prepare();
      // Only MCP calls need the guest call site before the async stack unwinds.
      const capture = mcpTools && kind === 'call' && hasOwn(mcpTools, payload[0]);
      pending[id] = capture ? { resolve, reject, error: new ErrorClass('') } : { resolve, reject };
      try {
        bridge(kind, id, ...payload);
      } catch (error) {
        delete pending[id];
        reject(error);
      }
    });
  };
  const invoke = (name, args) => request('call', () => {
    const encoded = stringify(args);
    if (encoded === undefined) throw new ErrorClass('Tool arguments must be a JSON object');
    return [name, encoded];
  });
  if (enableResources) {
    const resources = create(null);
    define(resources, 'read', { value: freeze((ref, options = {}) => request('resourceRead', () => {
      if (typeof ref !== 'string') throw new ErrorClass('resources.read(ref) expects a resource ref string');
      const encoded = stringify(options);
      if (encoded === undefined) throw new ErrorClass('Resource options must be a JSON object');
      return [ref, encoded];
    })), enumerable: true });
    define(globalThis, 'resources', { value: freeze(resources) });
  }
  for (const name of names) define(tools, name, { value: freeze(args => invoke(name, args)), enumerable: true });
  const descriptions = create(null);
  for (const entry of parse(catalogJSON)) {
    if (!hasOwn(tools, entry.name)) continue;
    descriptions[entry.name] = entry.description;
    if (mcpTools && entry.mcp === true) mcpTools[entry.name] = true;
  }
  const allTools = [];
  const toolEntries = create(null);
  for (const name of names) {
    if (!hasOwn(tools, name)) continue;
    toolEntries[name] = freeze({ name, description: descriptions[name] ?? '' });
    allTools.push(toolEntries[name]);
  }
  define(globalThis, 'ALL_TOOLS', { value: freeze(allTools) });
  const lookups = create(null);
  let lookupSequence = 0;
  // The host answers from the catalog and index it shares with mcp_list.
  const discover = request => {
    const id = ++lookupSequence;
    return new PromiseClass((resolve, reject) => {
      lookups[id] = resolve;
      try {
        bridge('discover', id, stringify(request));
      } catch (error) {
        delete lookups[id];
        reject(error);
      }
    });
  };
  define(globalThis, 'describeTool', { value: freeze(async (name, options = {}) => {
    if (typeof name !== 'string') throw new ErrorClass('describeTool(name) expects a tool name');
    if (!options || typeof options !== 'object' || Array.isArray(options) ||
        (options.format !== undefined && options.format !== 'schema'))
      throw new ErrorClass('describeTool accepts {format:"schema"}');
    if (options.format === 'schema') {
      if (!hasOwn(tools, name)) return {error: 'Tool is not available in this script: ' + name};
      return discover({kind: 'tool', name});
    }
    return hasOwn(tools, name) ? descriptions[name] ?? '' : undefined;
  }) });
  define(globalThis, 'describeNamespace', { value: freeze(async name => {
    if (typeof name !== 'string') throw new ErrorClass('describeNamespace(name) expects a server name');
    const entry = await discover({kind: 'namespace', name});
    if (!entry) return undefined;
    return {
      name: entry.name,
      ...(entry.description ? { description: entry.description } : {}),
      ...(entry.instructions ? { instructions: entry.instructions } : {}),
      tools: entry.tools.filter(tool => hasOwn(tools, tool)),
    };
  }) });
  const isSafeInteger = Number.isSafeInteger;
  define(globalThis, 'searchTools', { value: freeze(async (query, options = {}) => {
    if (typeof query !== 'string') throw new ErrorClass('searchTools(query) expects a string');
    if (!options || typeof options !== 'object' || Array.isArray(options) ||
        (options.format !== undefined && options.format !== 'compact'))
      throw new ErrorClass('searchTools accepts optional limit, namespace and format:"compact"');
    const limit = options.limit ?? 8;
    if (!isSafeInteger(limit) || limit < 1) throw new ErrorClass('searchTools limit must be a positive integer');
    if (options.namespace !== undefined && typeof options.namespace !== 'string')
      throw new ErrorClass('searchTools namespace must be a server name');
    if (options.format === 'compact' && !query.trim())
      return {error: 'Search by action and object. Use describeNamespace(server) or ALL_TOOLS to browse.'};
    const found = await discover({kind: 'search', query, limit, namespace: options.namespace, format: options.format});
    if (options.format === 'compact') return found;
    return found.filter(name => hasOwn(toolEntries, name)).map(name => toolEntries[name]);
  }) });
  const imageTypes = ${JSON.stringify(ee)};
  const imageUsage = 'image() expects an image block {type: "image", data, mimeType}, a base64 data: URL, or {path} to a local image file';
  // A file read is a Read call: it takes a call id, so settle() resolves it like any tool call.
  const showFile = path => request('imageFile', () => {
    if (!path) throw new ErrorClass('image() path must be a non-empty file path');
    return [path];
  });
  define(globalThis, 'image', { value: freeze(value => {
    let mimeType;
    let data;
    if (value && typeof value === 'object' && typeof value.path === 'string')
      return showFile(value.path);
    if (typeof value === 'string') {
      const match = /^data:([^;,]+);base64,/.exec(value);
      if (!match) throw new ErrorClass(imageUsage);
      mimeType = match[1];
      data = value.slice(match[0].length);
    } else if (value && typeof value === 'object' && value.type === 'image' &&
               typeof value.data === 'string' && typeof value.mimeType === 'string') {
      mimeType = value.mimeType;
      data = value.data;
    } else throw new ErrorClass(imageUsage);
    mimeType = mimeType.toLowerCase();
    if (mimeType === 'image/jpg') mimeType = 'image/jpeg';
    if (!imageTypes.includes(mimeType)) throw new ErrorClass('image() supports PNG, JPEG, GIF and WebP, not ' + mimeType);
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(data)) throw new ErrorClass('image() data must be base64 without whitespace; to show a file, await image({path})');
    bridge('image', mimeType, data);
  }) });
  const assert = (condition, message) => {
    if (!condition) throw new ErrorClass(message === undefined ? 'Assertion failed' : StringClass(message));
  };
  define(globalThis, 'assert', { value: freeze(assert) });
  const storeLimits = ${JSON.stringify(ye)};
  const state = new Map(Object.entries(parse(storeJSON)).map(([key, value]) => [key, stringify(value)]));
  const initialState = new Map(state);
  const bytes = value => {
    let size = 0;
    for (let i = 0; i < value.length; i++) {
      const code = value.charCodeAt(i);
      if (code < 128) size++;
      else if (code < 2048) size += 2;
      else if (code >= 0xd800 && code <= 0xdbff && i + 1 < value.length &&
               value.charCodeAt(i + 1) >= 0xdc00 && value.charCodeAt(i + 1) <= 0xdfff) {
        size += 4; i++;
      } else size += 3;
    }
    return size;
  };
  let stateBytes = 0;
  for (const [key, value] of state) stateBytes += bytes(key) + bytes(value);
  const checkKey = key => {
    if (storeError) {
      const error = new ErrorClass(storeError);
      error.name = 'StoreRestoreError';
      throw error;
    }
    if (typeof key !== 'string' || !key || key.length > storeLimits.keyChars)
      throw new ErrorClass('store key must be a non-empty string of at most ' + storeLimits.keyChars + ' characters');
  };
  const validateJSON = (value, seen = new Set()) => {
    if (value === null || typeof value === 'string' || typeof value === 'boolean') return;
    if (typeof value === 'number' && Number.isFinite(value)) return;
    if (typeof value !== 'object' || seen.has(value) ||
        (!Array.isArray(value) && Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null))
      throw new ErrorClass('store requires a JSON value; await promises before storing them');
    seen.add(value);
    for (const item of Array.isArray(value) ? value : Object.values(value)) validateJSON(item, seen);
    seen.delete(value);
  };
  define(globalThis, 'load', { value: freeze(key => {
    checkKey(key);
    return state.has(key) ? parse(state.get(key)) : undefined;
  }) });
  define(globalThis, 'store', { value: freeze((key, value) => {
    checkKey(key);
    if (value !== undefined) validateJSON(value);
    const encoded = value === undefined ? undefined : stringify(value);
    const previous = state.get(key);
    const size = stateBytes - (previous === undefined ? 0 : bytes(key) + bytes(previous)) +
      (encoded === undefined ? 0 : bytes(key) + bytes(encoded));
    if (encoded !== undefined && previous === undefined && state.size >= storeLimits.keys)
      throw new ErrorClass('store holds at most ' + storeLimits.keys + ' keys');
    if (size > storeLimits.totalBytes) throw new ErrorClass('store size limit exceeded; delete unused keys first');
    if (encoded === undefined) state.delete(key);
    else state.set(key, encoded);
    stateBytes = size;
  }) });
  const console = create(null);
  for (const method of ['log', 'info', 'warn', 'error', 'debug']) {
    define(console, method, { value: (...values) => {
      let rendered = '';
      for (let i = 0; i < values.length; i++) {
        if (i) rendered += ' ';
        rendered += format(values[i]) ?? StringClass(values[i]);
      }
      text(rendered);
    }, enumerable: true });
  }
  const toolAccess = new ProxyClass(freeze(tools), {
    get(target, name) {
      if (hasOwn(target, name)) return target[name];
      // Promise assimilation and JSON formatting may probe these properties.
      if (typeof name !== 'string' || name === 'then' || name === 'toJSON') return undefined;
      const distance = candidate => {
        const a = name.toLowerCase(), b = candidate.toLowerCase();
        let row = Array.from({length: b.length + 1}, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
          const next = [i];
          for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
          row = next;
        }
        return row[b.length];
      };
      const suggestions = name.length <= 100 ? allTools.map(entry => ({name: entry.name, distance: distance(entry.name)}))
        .filter(entry => entry.distance <= Math.max(2, Math.min(3, Math.floor(name.length / 3))))
        .sort((a, b) => a.distance - b.distance).slice(0, 3).map(entry => entry.name) : [];
      const error = new ErrorClass('Tool ' + name + ' is not available inside CodeMode. ' +
        (hasOwn(direct, name)
          ? 'Call ' + name + ' directly outside CodeMode.'
          : 'Use ALL_TOOLS or await searchTools(query) to find callable tools; check name in tools before calling.') +
        (suggestions.length ? ' Similar callable tools: ' + suggestions.join(', ') + '.' : ''));
      error.name = 'ToolCallError';
      error.kind = 'unavailable';
      error.toolName = name;
      markToolError?.(error, {callId: '', mcpBusiness: false});
      throw error;
    }
  });
  define(globalThis, 'tools', { value: toolAccess });
  define(globalThis, 'text', { value: freeze(text) });
  define(globalThis, 'console', { value: freeze(console) });
  return {
    format,
    toolErrorId: error => toolError?.(error)?.callId,
    trackRejection(promise, reason, handled) {
      if (handled) rejections.delete(promise);
      else rejections.set(promise, reason);
    },
    rejection() { return rejections.size ? {reason: rejections.values().next().value} : undefined; },
    storeWrites() {
      const writes = [];
      for (const key of new Set([...initialState.keys(), ...state.keys()])) {
        if (initialState.get(key) === state.get(key)) continue;
        writes.push(state.has(key) ? {key, value: parse(state.get(key))} : {key});
      }
      return stringify(writes);
    },
    settleDiscovery(id, payload) {
      if (!hasOwn(lookups, id)) return;
      const resolve = lookups[id];
      delete lookups[id];
      resolve(parse(payload));
    },
    settle(id, ok, payload) {
      if (!hasOwn(pending, id)) return;
      const waiter = pending[id];
      delete pending[id];
      const value = parse(payload);
      if (ok) waiter.resolve(value);
      else {
        // Only the host payload can opt this script into MCP diagnostics.
        const mcpBusiness = trackToolErrors && hasOwn(value, 'kind') && value.kind === 'mcp_business';
        // The catalog is optional. Only the host result determines the failure kind.
        const captured = mcpBusiness && hasOwn(waiter, 'error');
        const error = captured ? waiter.error : new ErrorClass(value.message);
        if (captured) error.message = value.message;
        const callId = hasOwn(value, 'callId') ? value.callId : undefined;
        markToolError?.(error, {callId: callId ?? '', mcpBusiness});
        error.name = 'ToolCallError';
        error.kind = value.kind;
        error.toolName = value.toolName;
        error.callId = mcpBusiness ? callId : value.callId;
        if (mcpBusiness && hasOwn(value, 'detail')) error.detail = value.detail;
        waiter.reject(error);
        return mcpBusiness;
      }
    }
  };
}`;function Se(a,e,t){let r=a?.match(/[\s(]codemode\.js:(\d+):(\d+)/);if(!r)return;let s=Number(r[1])-1,n=Number(r[2]),o=e.split(/\r\n|[\n\r\u2028\u2029]/)[s-1];if(!(o===void 0||t&&(n<1||n>Buffer.byteLength(o)+1)))return{location:`at code:${s}:${t?n:r[2]}`,source:o.slice(0,500)}}async function De(a){let e,t=!1,r,s=0,n=0,o=0,i=0,u=0,c="",l=!1,f=!1,h,_=a.maxSyncMs??N.maxSyncMs,g=performance.now(),y=new Set,O=new Set,I=new Set,w=new Set,k=0,q=d=>!Number.isSafeInteger(d)||d<1||d>u||y.has(d)?!1:(y.add(d),O.add(d),!0),v=d=>Y?.postMessage(d),b=(d,x,S={})=>{t||(t=!0,v({type:"done",status:d,...S.errorKind?{errorKind:S.errorKind}:{},...S.mcpError?{mcpError:S.mcpError}:{},...S.limitKind?{limitKind:S.limitKind}:{},...S.storeWrites?.length?{storeWrites:S.storeWrites}:{},...x===void 0?{}:{error:x.slice(0,4e3)},...O.size?{pendingCallIds:[...O]}:{},...h!==void 0&&d==="completed"?{returnValue:h}:{}}))},W=[],$=!1;Y?.on("message",d=>{$?ue(d):W.push(d)});let p=await Z.create({wasm:a.wasm,memoryLimit:N.memoryBytes,maxStackSize:X,interruptHandler:()=>t||e!==void 0&&Atomics.load(e,0)!==0?!0:performance.now()-g<=_?!1:(t=!0,v({type:"done",status:"timeout",error:`Uninterrupted JavaScript exceeded ${_/1e3} seconds. Time spent waiting for tools is excluded. Split long computations across scripts.`,...O.size?{pendingCallIds:[...O]}:{}}),!0),onUnhandledRejection:(d,x,S)=>{r&&p.withScope(()=>p.callFunction(r,p.undefined,d,x,S?p.true:p.false))},wasi:d=>({fd_write:(x,S,C,E)=>{let j=new DataView(d.buffer),T=0;for(let A=0;A<C;A++)T+=j.getUint32(S+A*8+4,!0);return j.setUint32(E,T,!0),0}})}),P=d=>b("limit",we[d],{limitKind:d}),H=d=>(s+=Buffer.byteLength(d),s>N.outputBytes||++n>N.outputItems?(P("output"),!1):!0),Ee=d=>{H(d)&&v({type:"output",text:d})},ve=p.newFunction("codeModeBridge",(d,x,S,C)=>{if(t)return p.undefined;switch(d.toString()){case"attempt":u=x.toNumber(),u>N.calls&&P("calls");break;case"output":Ee(x.toString());break;case"discover":{let E=x.toNumber(),j;try{j=JSON.parse(S.toString())}catch{j=void 0}if(E!==++k||!be(j)||j.kind==="tool"&&!I.has(j.name)){b("error","Invalid discovery bridge call");break}w.add(E),v({type:"discover",id:E,request:j});break}case"image":{let E=x.toString(),j=S.toString();if(i+=j.length,!ee.includes(E)||++o>N.images||i>N.imageBytes){P("images");break}v({type:"image",mimeType:E,data:j});break}case"imageFile":{let E=x.toNumber(),j=S.toString();if(!q(E)){b("error","Invalid image bridge call");break}v({type:"imageFile",id:E,path:j});break}case"resourceRead":{let E=x.toNumber(),j=S.toString(),T=C.toString();if(!q(E)){b("error","Invalid resource bridge call");break}let A=Buffer.byteLength(j)+Buffer.byteLength(T)>N.argumentBytes;v(A?{type:"resourceRead",id:E,ref:"",args:"",argumentError:"Resource arguments exceed the byte limit"}:{type:"resourceRead",id:E,ref:j,args:T});break}case"call":{let E=x.toNumber(),j=S.toString(),T=C.toString();if(!I.has(j)||!q(E)){b("error","Invalid tool bridge call");break}v(Buffer.byteLength(T)>N.argumentBytes?{type:"call",id:E,name:j,args:"",argumentError:"Tool arguments exceed the byte limit"}:{type:"call",id:E,name:j,args:T});break}default:b("error","Invalid bridge message")}return p.undefined}),ie=(d,x,S,C)=>{let E=Se(x,c,!1),j="\nIn template literals, escape embedded backticks as \\` and ${ as \\${.",T=(E?`
${E.source}`:"")+(S==="syntax"&&!C&&c.includes("`")?j:""),A;if(f){let D=Se(x,c,!0),K=C?.errorKind??S,z=C?.message??d,V=(D?`
${D.source}`:"")+(K==="syntax"&&c.includes("`")?j:"");A={error:(z+(D?`
${D.location}`:"")+V).slice(0,4e3),errorKind:K,scriptError:{message:(z+V).slice(0,4e3),location:D?.location},...C?.failedCallId?{failedCallId:C.failedCallId}:{}}}b("error",d+(E?`
${E.location}`:"")+T,{errorKind:S,mcpError:A})},J=d=>{let x=d instanceof U;ie(x?`${d.name}: ${d.message}`:d instanceof Error?d.message:"Script failed",x?d.stack:void 0,x&&d.name==="SyntaxError"?"syntax":"script_exception")},ae,le,ce,R,te=()=>{try{p.executePendingJobs(),setImmediate(()=>{!t&&O.size===0&&w.size===0&&b("incomplete","Script is waiting on a promise with no pending tool calls")})}catch(d){J(d)}},je=d=>{l=!0,f=d.mcpErrorHandling,c=d.code,e=new Int32Array(d.interrupt);for(let S of d.tools)I.add(S);R=p.withScope(S=>S.escape(p.callFunction(p.evalCode(xe,"codemode-prelude.js"),p.undefined,ve,p.newString(JSON.stringify(d.tools)),p.newString(JSON.stringify(d.directTools??[])),p.newString(JSON.stringify(d.toolCatalog??[])),p.newString(JSON.stringify(d.storeSnapshot??{})),p.newString(d.storeError??""),d.resources?p.true:p.false,d.mcpErrorHandling?p.true:p.false))),ae=R.getProp("settle"),le=R.getProp("settleDiscovery"),ce=R.getProp("format"),r=R.getProp("trackRejection");let x=p.evalCode(`(async () => {
${c}
})()`,"codemode.js");p.markPromiseHandled(x),p.resolvePromise(x).then(S=>{if(!t)try{let C=(T,A=!1)=>{let D=f?p.withScope(()=>{let M=p.callFunction(R.getProp("toolErrorId"),R,T);return M.isString?M.toString():void 0}):void 0,K,z;try{p.withScope(()=>{let M=T.getProp("stack");K=M.isUndefined?void 0:M.toString(),z=T.getProp("name").toString()})}catch{}let V=(M,ke)=>M==="StoreRestoreError"?"store_restore":A?"unhandled_rejection":M==="SyntaxError"?"syntax":ke?"tool_call":"script_exception",pe=A?"Unhandled promise rejection: ":"",de=T.toString();ie(pe+de,K,V(z,z==="ToolCallError"),{message:pe+(D?"ToolCallError":de),errorKind:V(D===void 0?z:void 0,D!==void 0),failedCallId:D})};if("error"in S){C(S.error);return}let E=p.withScope(T=>T.escape(p.callFunction(R.getProp("rejection"),R)));if(!E.isUndefined){p.withScope(()=>C(E.getProp("reason"),!0)),E.dispose();return}if(E.dispose(),O.size>0){b("incomplete","Script returned with pending tool calls");return}S.value.isUndefined||p.withScope(()=>{let T=p.callFunction(ce,R,S.value);if(T.isUndefined)return;let A=T.toString();H(A)&&(h=A)});let j=p.withScope(()=>p.callFunction(R.getProp("storeWrites"),R).toString());b("completed",void 0,{storeWrites:JSON.parse(j)})}catch(C){J(C)}},J),x.dispose(),te()},ue=d=>{if(!t){if(g=performance.now(),d?.type==="start"){if(l||typeof d.mcpErrorHandling!="boolean"||typeof d.code!="string"||!Array.isArray(d.tools)||d.directTools!==void 0&&!Array.isArray(d.directTools)||d.toolCatalog!==void 0&&(!Array.isArray(d.toolCatalog)||!d.toolCatalog.every(x=>x&&typeof x.name=="string"&&typeof x.description=="string"))||!(d.interrupt instanceof SharedArrayBuffer)){b("error","Invalid start message");return}try{je(d)}catch(x){J(x)}return}if(l&&d?.type==="discovered"){if(!w.delete(d.id)){b("error","Unexpected host discovery result");return}try{p.withScope(()=>p.callFunction(le,R,p.newNumber(d.id),p.newString(JSON.stringify(d.result)))),te()}catch(x){J(x)}return}if(!l||!d||d.type!=="settle"||typeof d.ok!="boolean"||typeof d.payload!="string"||!O.delete(d.id)||Buffer.byteLength(d.payload)>N.resultBytes){b("error","Invalid host result");return}try{p.withScope(()=>{p.callFunction(ae,R,p.newNumber(d.id),d.ok?p.true:p.false,p.newString(d.payload))}),d.ok&&v({type:"received",id:d.id}),te()}catch(x){J(x)}}};$=!0;for(let d of W.splice(0))ue(d)}Y&&De(Ie).catch(()=>{Y?.postMessage({type:"done",status:"error",error:"Unable to initialize the script VM",errorKind:"runtime_start"}),Y?.close()});
/**
 * @license
 * Copyright 2026 Google LLC
 * Copyright 2026 Qwen Team
 * SPDX-License-Identifier: Apache-2.0
 */
