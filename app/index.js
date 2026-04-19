import React, { useEffect, useRef } from 'react';

const SubmitComponent = () => {
  // 1. OKボタンへの参照を作成
  const okButtonRef = useRef(null);

  // 2. ボタンが押された時の処理（メッセージボックスを表示）
  const handleOkClick = () => {
    alert('submit');
  };

  useEffect(() => {
    // 3. URLパラメータを解析
    const params = new URLSearchParams(window.location.search);
    
    // クエリパラメータ test=202604 があるかチェック
    if (params.get('test') === '202604') {
      // 4. OKボタンをプログラムからクリックする
      if (okButtonRef.current) {
        okButtonRef.current.click();
      }
    }
  }, []); // 画面が表示された時に1回だけ実行

  return (
    <div style={{ padding: '50px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h2>自動実行テスト</h2>
      <p>
        URLの末尾に <code>?test=202604</code> を付けてリロードすると、<br />
        自動的に「OK」ボタンが押されます。
      </p>

      {/* OKボタン */}
      <button 
        ref={okButtonRef} 
        type="button"
        onClick={handleOkClick}
        style={{
          padding: '10px 30px',
          fontSize: '1.2rem',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        OK
      </button>
    </div>
  );
};

export default SubmitComponent;
