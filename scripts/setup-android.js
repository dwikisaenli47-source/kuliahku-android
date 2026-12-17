const fs=require('fs'),f='android/app/src/main/AndroidManifest.xml';let m=fs.readFileSync(f,'utf8');
['CAMERA','POST_NOTIFICATIONS','SCHEDULE_EXACT_ALARM','RECEIVE_BOOT_COMPLETED','VIBRATE'].forEach(p=>{const l=`<uses-permission android:name="android.permission.${p}" />`;if(!m.includes(`android.permission.${p}"`))m=m.replace('<application',l+'\n    <application')});
fs.writeFileSync(f,m);console.log('Izin Android ditambahkan.');
