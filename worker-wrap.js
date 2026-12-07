// 인식 데이터 요청(lang/*.traineddata.gz)을 같은 폴더의 lang/*.js(base64)로 돌려주는 작은 연결부
(function () {
  const realFetch = self.fetch.bind(self);
  self.fetch = async (url, opts) => {
    const m = String(url).match(/lang\/(\w+)\.traineddata(\.gz)?$/);
    if (!m) return realFetch(url, opts);
    self.TESS_LANG = self.TESS_LANG || {};
    if (!self.TESS_LANG[m[1]]) importScripts(new URL(`lang/${m[1]}.js`, self.location.href).href);
    const bin = atob(self.TESS_LANG[m[1]]), u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    delete self.TESS_LANG[m[1]];
    return new Response(u8, { status: 200 });
  };
  importScripts(new URL('worker.min.js', self.location.href).href);
})();
