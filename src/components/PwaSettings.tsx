import { useEffect, useState } from 'react'
import { pwa, subscribePwa, installApp } from '../services/pwa'

function formatVersion(value:string){
 const date=new Date(value)
 if(Number.isNaN(date.getTime()))return value
 return new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(date)+' JST'
}
export default function PwaSettings(){
 const [state,setState]=useState({...pwa})
 const [message,setMessage]=useState('')
 useEffect(()=>{const sync=()=>setState({...pwa});const unsubscribe=subscribePwa(sync);sync();return unsubscribe},[])
 return <section className="pwa-settings">
  <h3>アプリ・通信</h3>
  <div className="line"><span>通信状態</span><strong>{state.online?'オンライン':'オフライン'}</strong></div>
  <div className="line"><span>動作方式</span><strong>Web軽量版</strong></div>
  <div className="line"><span>起動形式</span><strong>{state.installed?'アプリ':'ブラウザ'}</strong></div>
  <div className="line"><span>アプリバージョン</span><span>{formatVersion(state.version)}</span></div>
  {state.installable&&<button className="primary" onClick={()=>void installApp().catch(e=>setMessage(String(e)))}>アプリをインストール</button>}
  {!state.installed&&!state.installable&&<p className="muted">対応ブラウザのメニューからホーム画面への追加・アプリのインストールができます。</p>}
  <p className="muted">起動・再読み込みには通信が必要です。起動後は通信が切れても読み込み済みの会計・在庫管理を利用できます。データは端末内に保存されます。</p>
  <button disabled={!state.online} onClick={()=>{if(window.confirm('未確定の会計・編集中の内容がないことを確認しましたか？'))window.location.reload()}}>再読み込み</button>
  {message&&<p role="status">{message}</p>}
 </section>
}
