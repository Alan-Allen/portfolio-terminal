import { useState } from 'react';
import terminalData from './data.json';

// 定義指令別名對照表：將中文輸入對應到 JSON 內的英文鍵值
// 您可以在這裡隨意增加使用者可能會輸入的同義詞
const commandAliases = {
  '幫助': 'help',
  '關於': 'about',
  '關於我': 'about',
  '自我介紹': 'about',
  '專案': 'projects',
  '作品': 'projects',
  '專題': 'projects',
  '經歷': 'experience',
  '學歷': 'experience',
  '履歷': 'experience',
  '技術': 'skills',
  '技能': 'skills',
  '聯絡': 'contact',
  '聯絡我': 'contact',
  '連結': 'contact',
  '清除': 'clear',
  '清空': 'clear'
};

export default function App() {
  const [display, setDisplay] = useState({
    title: "SYSTEM READY",
    content: [
      "Welcome to Chenghan OS v1.0.0",
      "Type 'help' or '幫助' to see available commands."
    ]
  });

  const [input, setInput] = useState('');

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      // 取得使用者輸入並轉為小寫
      let rawCmd = input.trim().toLowerCase();
      
      // 核心邏輯：如果輸入的文字在對照表內，就將它轉換成標準的英文指令
      // 如果不在對照表內，就保持原本的輸入（這確保了原本打英文也能通）
      const cmd = commandAliases[rawCmd] || rawCmd;

      if (cmd === 'clear') {
        setDisplay({
          title: "SYSTEM READY",
          content: []
        });
      } else if (cmd === '') {
        // 若沒有輸入內容按 Enter，則不作任何動作
      } else if (terminalData[cmd]) {
        // 從 JSON 尋找對應的資料並顯示
        setDisplay(terminalData[cmd]);
      } else {
        setDisplay({
          title: "ERROR",
          content: [`Command not found: ${rawCmd}`, "Type 'help' or '幫助' for available commands."]
        });
      }
      
      setInput('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-green-500 font-mono p-6 sm:p-10 flex flex-col justify-center items-center selection:bg-green-500 selection:text-gray-950">
      <div className="w-full max-w-4xl">

        <div className="relative border-2 border-green-600 rounded-lg h-[500px] bg-gray-900/40 shadow-[0_0_15px_rgba(22,163,74,0.15)] flex flex-col">
          <h2 className="absolute -top-5 left-8 bg-gray-950 px-4 text-3xl font-extrabold text-green-400 tracking-widest uppercase z-10">
            {display.title}
          </h2>

          <div className="p-8 overflow-y-auto flex-1 text-base sm:text-lg leading-relaxed text-green-300">
            {display.content.map((line, index) => (
              <div 
                key={index} 
                className="whitespace-pre-wrap mb-2"
                dangerouslySetInnerHTML={{ __html: line }}
              />
            ))}
            <span className="animate-pulse font-bold text-green-500">_</span>
          </div>
        </div>

        <div className="mt-8 flex items-center bg-gray-900/80 p-4 rounded-lg border border-gray-800 shadow-inner">
          <span className="mr-4 text-blue-400 font-bold text-lg">user@chenghan:~$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            className="flex-1 bg-transparent outline-none text-green-400 font-mono text-lg caret-green-500"
            autoFocus
            spellCheck="false"
            autoComplete="off"
            placeholder="輸入指令 (例如: projects 或 作品)"
          />
        </div>

      </div>
    </div>
  );
}