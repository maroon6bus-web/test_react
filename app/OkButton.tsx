'use client';

import { useEffect, useRef } from "react";

export function OkButton() {
  const okButtonRef = useRef<HTMLButtonElement>(null);

  const handleOkClick = () => {
    alert('submit');
  };

  useEffect(() => {
    const url = new URL(window.location.href);
    const testParam = url.searchParams.get('test');

    if (testParam) {
      // YYYYMMDD形式の先頭6桁（YYYYMM）を取得して数値化
      const yearMonth = parseInt(testParam.substring(0, 6), 10);

      // 202203から202504の間でない場合のバリデーション
      if (yearMonth < 202203 || yearMonth > 202504) {
        alert('期間が不正です。');
      } else {
        // 正常な期間の場合はボタンを自動クリック
        okButtonRef.current?.click();
      }

      // URLから対象のパラメータを削除
      url.searchParams.delete('test');
      // ページをリロードせずにURLを書き換え
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }, []);

  return (
    <button
      ref={okButtonRef}
      className="flex h-12 w-full items-center justify-center rounded-full bg-[#007bff] px-5 text-white transition-colors hover:bg-[#0069d9] md:w-[158px]"
      type="button"
      onClick={handleOkClick}
    >
      OK
    </button>
  );
}