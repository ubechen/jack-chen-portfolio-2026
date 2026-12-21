import { useState } from 'react';
import { Mail } from 'lucide-react';

export function MailDraft({ intent }: { intent?: string }) {
  const [name, setName] = useState(''),
    [message, setMessage] = useState('');
  const [product, setProduct] = useState('');
  const subject = (intent || '展館訪客交流') + '｜' + (name.trim() || '新朋友');
  const details = intent && product.trim() ? '產品名稱或網址　' + product.trim() + '\n\n' : '';
  const body =
    'Jack 你好，\n\n我是 ' +
    (name.trim() || '展館訪客') +
    '。\n\n' +
    details +
    message.trim() +
    (intent ? '' : '\n\n（如要交換名片，請在寄信前自行附上名片檔案。）');
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href =
          'mailto:taiyun0614@gmail.com?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(body);
      }}
    >
      {!intent && <h3>交換名片・留下回饋</h3>}
      <label>
        怎麼稱呼你
        <input
          autoComplete="name"
          value={name}
          maxLength={80}
          onChange={(e) => setName(e.target.value)}
          placeholder="你的名字（選填）"
        />
      </label>
      {intent && (
        <label>
          產品名稱或網址（選填）
          <input value={product} maxLength={180} onChange={(e) => setProduct(e.target.value)} />
        </label>
      )}
      <label>
        {intent ? '想改善的問題' : '想對 Jack 說的話'}
        <textarea
          required
          maxLength={intent ? 500 : 2000}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            intent
              ? '例如：我們的系統操作步驟很多，希望了解哪些地方可以簡化。'
              : '合作邀請、參觀心得，或簡單打聲招呼…'
          }
        />
      </label>
      {intent && <p>請勿提供公司機密、帳號密碼或未公開的敏感資料。</p>}
      <p className="reception-note">
        下一步會開啟你的郵件程式，請在裡面確認並寄送。網站不會上傳或保存這些資料。若未開啟郵件程式，可直接寄至上方
        Email。
      </p>
      <button type="submit" disabled={!message.trim()}>
        <Mail size={17} />
        開啟郵件寄給 Jack
      </button>
    </form>
  );
}
