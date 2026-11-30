function renderSheetTable(gasUrl) {
  const table = document.getElementById('sheet-table');
  const loadingMsg = document.getElementById('loading-msg');
  if (!table || !loadingMsg) return;

  // 一意のコールバック関数名を作成
  const callbackName = 'gasCallback_' + Date.now();

  // グローバルに一時的な受け取り関数を定義
  window[callbackName] = function(rows) {
    loadingMsg.style.display = 'none';
    table.innerHTML = '';

    rows.forEach((row, rowIndex) => {
      const tr = document.createElement('tr');
      row.forEach(cell => {
        const cellTag = document.createElement(rowIndex === 0 ? 'th' : 'td');
        cellTag.textContent = cell;
        tr.appendChild(cellTag);
      });
      table.appendChild(tr);
    });

    // 処理が終わったら後片付け
    delete window[callbackName];
    script.remove();
  };

  // <script>タグを生成してGASを読み込む（CORSエラーを回避）
  const script = document.createElement('script');
  const separator = gasUrl.includes('?') ? '&' : '?';
  script.src = `${gasUrl}${separator}callback=${callbackName}`;
  script.onerror = function() {
    loadingMsg.textContent = 'データの読み込みに失敗しました。';
  };
  document.body.appendChild(script);
}
renderSheetTable(myGasUrl);
