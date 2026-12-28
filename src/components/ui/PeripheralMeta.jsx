import { useState, useEffect } from 'react';

export default function PeripheralMeta() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = String(now.getUTCHours()).padStart(2, '0');
      const m = String(now.getUTCMinutes()).padStart(2, '0');
      const s = String(now.getUTCSeconds()).padStart(2, '0');
      setTime(`${h}:${m}:${s}`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="hidden xl:flex fixed left-4 top-1/2 -translate-y-1/2 flex-col font-mono text-[10px] text-accent/60 leading-relaxed tracking-wider">
        <div>0x0045af</div>
        <div>0x0045b0</div>
        <div>0x0045b1</div>
        <div className="mt-8">v0.1.0-alpha</div>
        <div className="mt-8">temp: 42c</div>
        <div>load: 0.07</div>
      </div>
      <div className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 flex-col items-end font-mono text-[10px] text-accent/60 leading-relaxed tracking-wider">
        <div>sys.time</div>
        <div>{time} utc</div>
        <div className="mt-8">uptime</div>
        <div>99.97%</div>
        <div className="mt-8">status</div>
        <div>operational</div>
      </div>
    </>
  );
}