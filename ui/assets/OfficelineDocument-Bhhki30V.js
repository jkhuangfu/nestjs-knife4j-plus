var Ee=Object.defineProperty,Pe=Object.defineProperties;var Re=Object.getOwnPropertyDescriptors;var K=Object.getOwnPropertySymbols;var De=Object.prototype.hasOwnProperty,qe=Object.prototype.propertyIsEnumerable;var Z=(t,e,s)=>e in t?Ee(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s,Y=(t,e)=>{for(var s in e||(e={}))De.call(e,s)&&Z(t,s,e[s]);if(K)for(var s of K(e))qe.call(e,s)&&Z(t,s,e[s]);return t},X=(t,e)=>Pe(t,Re(e));import{Z as Ne,S as Ve,a as Ue,w as He,N as L,O as w,U as Q,Q as D,k as T,X as z,P as Le,a3 as Be,V as we,f as V}from"./vue-vendor-CrSV_Q_v.js";import{b as i,m as B,_ as ze,u as Oe,c as O,k as U,L as H,l as Me}from"./doc-CyA8sCJ6.js";import"./theme-eclipse-B_kj1FaA.js";import"./antd-vue-Dy25Raog.js";const k=`
.content-line {
  height: 25px;
  line-height: 25px;
}
.content-line-count {
  height: 35px;
  line-height: 35px;
}
.title {
  margin-top: 25px;
}
.knife4j-description {
 /*  width: 90%;
  margin: 15px auto; */
  margin-top: 5px;
}
.divider {
  margin: 4px 0;
}
.divider-count {
  margin: 8px 0;
}
.knife4j-document {
  margin-top: 30px;
}
.api-tab {
  margin-top: 15px;

  .ant-tag {
    height: 32px;
    line-height: 32px;
  }
}
.knife4j-menu-api-deprecated {
  text-decoration: line-through;
}

.knife4j-api-title {
  margin-top: 10px;
  margin-bottom: 5px;
  font-size: 16px;
  font-weight: 600;
  color: #616368;
  height: 35px;
  line-height: 35px;
}
.knife4j-api-row {
  height: 45px;
  line-height: 45px;
}

.knife4j-api-summary {
  border-color: #49cc90;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  padding: 2px;
  cursor: pointer;
}
.knife4j-api-summary-method {
  font-size: 14px;
  font-weight: 700;
  min-width: 80px;
  padding: 6px 15px;
  text-align: center;
  border-radius: 3px;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.1);
  font-family: Titillium Web, sans-serif;
  color: #fff;
}
.knife4j-api-summary-path {
  font-size: 14px;
  display: flex;
  -webkit-box-flex: 0;
  -ms-flex: 0 3 auto;
  flex: 0 3 auto;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  word-break: break-all;
  padding: 0 32px;
}

.knife4j-api-post {
  border-color: #49cc90;
  background: rgba(73, 204, 144, 0.1);
}
.knife4j-api-post .knife4j-api-summary-method {
  background: #49cc90;
}

.knife4j-api-get {
  border-color: #61affe;
  background: rgba(97, 175, 254, 0.1);
}
.knife4j-api-get .knife4j-api-summary-method {
  background: #61affe;
}
.knife4j-api-head {
  border-color: #9012fe;
  background: rgba(144, 18, 254, 0.1);
}
.knife4j-api-head .knife4j-api-summary-method {
  background: #9012fe;
}
.knife4j-api-put {
  border-color: #fca130;
  background: rgba(252, 161, 48, 0.1);
}
.knife4j-api-put .knife4j-api-summary-method {
  background: #fca130;
}
.knife4j-api-delete {
  border-color: #f93e3e;
  background: rgba(249, 62, 62, 0.1);
}
.knife4j-api-delete .knife4j-api-summary-method {
  background: #f93e3e;
}
.knife4j-api-options {
  border-color: #0d5aa7;
  background: rgba(13, 90, 167, 0.1);
}
.knife4j-api-options .knife4j-api-summary-method {
  background: #0d5aa7;
}
.knife4j-api-patch {
  border-color: #50e3c2;
  background: rgba(80, 227, 194, 0.1);
}
.knife4j-api-patch .knife4j-api-summary-method {
  background: #50e3c2;
}
#knife4jDoc ul{
  padding-left: 10px;
  list-style: none;
  counter-reset: ordered;
}

#knife4jDoc ul li:before {
  counter-increment: ordered;
  content: counters(ordered,".")" ";
  color:#1890ff;
}
.api-basic {
  padding: 11px;
}
.api-basic-title {
  font-size: 14px;
  font-weight: 700;
}
.api-basic-body {
  font-size: 14px;
  font-family: -webkit-body;
}
.knife4j-api-editor-show {
  margin: 15px 0;
  font: 100 12px/18px monaco, andale mono, courier new;
  padding: 10px 12px;
  border: #ccc 1px solid;
  border-left-width: 4px;
  background-color: #fefefe;
  box-shadow: 0 0 4px #eee;
  word-break: break-all;
  word-wrap: break-word;
  color: #444;
}
.knife4j-api-editor-show .string { color: green; }        /*字符串的样式*/
.knife4j-api-editor-show .number { color: darkorange; }    /*数字的样式*/
.knife4j-api-editor-show .boolean { color: blue; }        /*布尔型数据的样式*/
.knife4j-api-editor-show .null { color: magenta; }        /*null值的样式*/
.knife4j-api-editor-show .key { color: red; }            /*key值的样式*/
.api-description {
  border-left: 4px solid #ddd;
  line-height: 30px;
}
.api-body-desc {
  padding: 10px;
  min-height: 35px;
  box-sizing: border-box;
  border: 1px solid #e8e8e8;
}
.ant-card-body {
  padding: 5px;
}
.api-title {
  margin-top: 10px;
  margin-bottom: 5px;
  font-size: 16px;
  font-weight: 600;
  height: 30px;
  line-height: 30px;
  border-left: 4px solid #00ab6d;
  text-indent: 8px;
}
.content-line {
  height: 25px;
  line-height: 25px;
}
.content-line-count {
  height: 35px;
  line-height: 35px;
}
.divider {
  margin: 4px 0;
}
.knife4j-doc-m{
  position: fixed;
  height: 500px;
  width: 400px;
  border: 1px solid #b7b4b4;
  overflow-y: auto;
  right: 12px;
  top: 40px;
  z-index: 9999;
  background: #fcfafa;
}
`;function $e(t,e,s){return`<!DOCTYPE html>
  <html>
  <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1.0">
      <title>${t}</title>
      <link rel="stylesheet" href="https://lf9-cdn-tos.bytecdntp.com/cdn/expire-1-M/ant-design-vue/1.7.8/antd.min.css" />
      <style>
      ${e}
      </style>
  </head>
  <body>
      <div id="knife4jDocument" class="resume_preview_page" style="margin:10px auto;width:88%">
      <div class="htmledit_views" >
        <a-row>
          <!--基础信息-->
          <a-row>
            <a-col :span="24">
              <div class="title">
                <h2>{{instance.title}}</h2>
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>简介</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.description" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>作者</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.contact" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>版本</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.version" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>host</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.host" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>basePath</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.basePath" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>服务Url</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.termsOfService" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>分组名称</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.name" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>分组url</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.url" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>分组location</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.location" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>接口统计信息</h3>
                  </a-col>
                  <a-col :span="19">
                    <a-row class="content-line-count" v-for="param in instance.pathArrs" :key="param.method">
                      <a-col :span="3">
                        {{param.method}}
                      </a-col>
                      <a-col :span="2">
                        <a-tag color="#108ee9">{{param.count}}</a-tag>
                      </a-col>
                      <a-divider class="divider-count" />
                    </a-row>
                  </a-col>
                </a-row>
              </div>
            </a-col>
          </a-row>
    
          <!--目录-->
          <a-row id="knife4j-doc-m" class="knife4j-doc-m">
            <a-row style="float: right;width: 57px;z-index: 10000;overflow: hidden;">
              <a-button type="link" id="btnHide">隐藏</a-button>
            </a-row>
            <a-row v-if="hideShow" id="knife4jDoc">
              <ul>
                <li><a href="#knife4jDocument">主页</a></li>
                <li v-for="tag in tags" :key="tag.name">
                  <a :href="'#'+tag.name">{{tag.name}}</a>
                  <ul>
                    <li v-for="c in tag.childrens" :key="c.id"><a :href="'#'+c.operationId">{{c.summary}}</a></li>
                  </ul>
                </li>
              </ul>
            </a-row>
          </a-row>
          <!--分组API信息-->
          <!--遍历tags-->
          <a-row v-for="tag in tags" :key="tag.name">
            <h1 :id="tag.name">{{tag.name}}</h1>
            <div class="knife4j-document" v-for="api in tag.childrens">
              <!--接口基本信息-->
              <a-row>
                <a-row :id="api.operationId" class="knife4j-api-title">
                  <span v-if="api.deprecated" class="knife4j-menu-api-deprecated">
                    {{ api.summary }}
                  </span>
                  <span v-else>
                    {{ api.summary }}
                  </span>
                </a-row>
                <a-row :class="'knife4j-api-' + api.methodType.toLowerCase()">
                  <div class="knife4j-api-summary">
                    <span class="knife4j-api-summary-method">{{ api.methodType }}</span>
                    <span class="knife4j-api-summary-path">{{ api.showUrl }}</span>
                  </div>
                </a-row>
                <a-row class="knife4j-api-row">
                  <a-col :span="12">
                    <a-row>
                      <a-col class="api-basic-title" :span="6">请求数据类型</a-col>
                      {{ api.consumes }}
                    </a-row>
                  </a-col>
                  <a-col :span="12">
                    <a-row>
                      <a-col class="api-basic-title" :span="6">响应数据类型</a-col>
                      {{ api.produces }}
                    </a-row>
                  </a-col>
                </a-row>
              </a-row>
              <div v-if="api.author">
                <div class="api-title">
                  开发者
                </div>
                <div v-if="api.author" v-html="api.author" class="api-body-desc"></div>
              </div>
              <!--接口描述-->
              <div v-if="api.description">
                <div class="api-title">
                  接口描述
                </div>
                <div
                  v-if="api.description"
                  v-html="api.description"
                  class="api-body-desc"
                ></div>
              </div>
              <!--请求示例-->
              <div v-if="api.requestValue">
                <div class="api-title">
                  请求示例
                </div>
                <pre
                  class="knife4j-api-editor-show"
                  v-html="formaterJson(api.requestValue)"
                ></pre>
              </div>
              <div class="api-title">
              请求参数
              </div>
              <a-table default-expand-all-rows :columns="columns" :data-source="api.reqParameters"
                :row-key="genUnionTableKey"
                size="small"
                :pagination="page" >
                  <template slot="requireTemplate" slot-scope="text">
                    <span v-if="text" style="color:red">{{ text.toLocaleString() }}</span>
                    <span v-else>{{ text.toLocaleString() }}</span>
                  </template>

                  <template slot="typeTemplate" slot-scope="text">
                    <span :class="'knife4j-request-' + text">{{ text }}</span>
                  </template>

                  <template slot="datatypeTemplate" slot-scope="text, record">
                    <data-type :text="text" :record="record"></data-type>
                  </template>
              </a-table>
              <!--响应状态-->
              <div class="api-title">
                响应状态
              </div>
              <a-table
                :columns="responseStatuscolumns"
                :data-source="api.responseCodes"
                row-key="code"
                size="small"
                :pagination="page"
              >
                <template slot="descriptionTemplate" slot-scope="text">
                  <div v-html="text"></div>
                </template>
              </a-table>
              <!--响应参数-->
              <!--响应参数需要判断是否存在多个code-schema的情况-->
              <div v-if="api.multipartResponseSchema">
                <!--多个响应编码code的情况在离线文档中需要单独遍历分开-->
                <a-tabs v-for="resp in api.multipCodeDatas" :key="resp.code">
                  <a-tab-pane :tab="resp.code">
                    <!--判断响应头-->
                    <div v-if="resp.responseHeaderParameters">
                      <div class="api-title">
                        响应Header
                      </div>
                      <a-table
                        :columns="responseHeaderColumns"
                        :data-source="resp.responseHeaderParameters"
                        row-key="id"
                        size="small"
                        :pagination="page"
                      >
                      </a-table>
                    </div>
                    <!--响应参数-->
                    <div class="api-title">
                      响应参数
                    </div>
                    <a-table
                      :columns="responseParametersColumns"
                      :data-source="resp.data"
                      row-key="id"
                      size="small"
                      :pagination="page"
                    >
                    </a-table>
                    <div class="api-title">
                      响应示例
                    </div>
                    <div class="api-editor-show" v-if="resp.responseBasicType">
                      {{ resp.responseText }}
                    </div>
                    <pre
                      class="knife4j-api-editor-show"
                      v-else
                      v-html="formaterJson(resp.responseValue)"
                    ></pre>
                    <!-- <editor-show :value="resp.responseBasicType ? resp.responseText : resp.responseValue"></editor-show> -->
                    <!-- <editor :value="resp.responseBasicType ? resp.responseText : resp.responseValue" @init="multiResponseSampleEditorInit" lang="json" theme="eclipse" width="100%" :height="editorMultiHeight"></editor> -->
                  </a-tab-pane>
                </a-tabs>
              </div>
              <div v-else>
                <!--判断响应头-->
                <div v-if="api.responseHeaderParameters">
                  <div class="api-title">
                    响应Header
                  </div>
                  <a-table
                    :columns="responseHeaderColumns"
                    :data-source="api.responseHeaderParameters"
                    row-key="id"
                    size="small"
                    :pagination="page"
                  >
                  </a-table>
                </div>
                <!--响应参数-->
                <div class="api-title">
                  响应参数
                </div>
                <a-table
                  :columns="responseParametersColumns"
                  :data-source="api.multipData.data"
                  row-key="id"
                  size="small"
                  :pagination="page"
                >
                </a-table>
                <div class="api-title">
                  响应示例
                </div>
                <div class="api-editor-show" v-if="api.multipData.responseBasicType">
                  {{ api.multipData.responseText }}
                </div>
                <pre
                  class="knife4j-api-editor-show"
                  v-else
                  v-html="formaterJson(api.multipData.responseValue)"
                ></pre>
              </div>
              

            <!--接口遍历结束-->
            </div>
          </a-row>
      </a-row>

      </div>
      </div>
      <script src="https://lf9-cdn-tos.bytecdntp.com/cdn/expire-1-M/vue/2.6.9/vue.js"><\/script>
      
      <script src="https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-M/ant-design-vue/1.7.8/antd.min.js"><\/script>
      <script type="text/javascript">
      function getData(){
        var datas=${s};
        //console(datas);
        return datas;
      }

      function main(){
        //当前接口json数据
        var d=getData();
        //请求参数table-header
        const requestcolumns = [
          {
            title: "参数名称",
            dataIndex: "name",
            width: "30%"
          },
          {
            title: "参数说明",
            dataIndex: "description",
            width: "25%"
          },
          {
            title: "请求类型",
            dataIndex: "in",
            scopedSlots: { customRender: "typeTemplate" }
          },
          {
            title: "是否必须",
            dataIndex: "require",
            scopedSlots: { customRender: "requireTemplate" }
          },
          {
            title: "数据类型",
            dataIndex: "type",
            scopedSlots: { customRender: "datatypeTemplate" }
          },
          {
            title: "schema",
            dataIndex: "schemaValue",
            width: "15%"
          }
        ];
        //响应状态table-header
        const responseStatuscolumns = [
          {
            title: "状态码",
            dataIndex: "code",
            width: "20%"
          },
          {
            title: "说明",
            dataIndex: "description",
            width: "55%",
            scopedSlots: { customRender: "descriptionTemplate" }
          },
          {
            title: "schema",
            dataIndex: "schema"
          }
        ];
        //响应头-header
        const responseHeaderColumns = [
          {
            title: "参数名称",
            dataIndex: "name",
            width: "30%"
          },
          {
            title: "参数说明",
            dataIndex: "description",
            width: "55%"
          },
          {
            title: "数据类型",
            dataIndex: "type"
          }
        ];
        const responseParametersColumns = [
          {
            title: "参数名称",
            dataIndex: "name",
            width: "35%"
          },
          {
            title: "参数说明",
            dataIndex: "description",
            width: "40%"
          },
          {
            title: "类型",
            dataIndex: "type"
          },
          {
            title: "schema",
            dataIndex: "schemaValue",
            width: "15%"
          }
        ];
        //dataType组件
        var dataType={
          name: "DataType",
          props: {
            text: {
              type: String,
              required: true
            },
            record: {
              type: Object,
              required: true
            }
          },
          data:function(){
            return {
               validators: []
            }
          },
          created() {
            this.intiValidator();
          },
          methods: {
            intiValidator() {
              var that = this;
              const record = this.record;
              if (record.validateInstance != null) {
                var len = that.getJsonKeyLength(record.validateInstance);
                var _size = 0;
                for (var k in record.validateInstance) {
                  var str = k + ":" + record.validateInstance[k];
                  that.validators.push({ key: k, val: str });
                }
              }
            },
            getJsonKeyLength(json) {
              var size = 0;
              if (json != null) {
                for (var key in json) {
                  if (json.hasOwnProperty(key)) size++;
                }
              }
              return size;
            }
          },
          template:'<div><span v-if="!record.validateStatus">{{text}}</span><span v-else class="knife4j-request-validate-jsr"><a-tooltip placement="right"><template slot="title"><div v-for="pt in validators" :key="pt.key">{{pt.val}}</div></template>{{text}}</a-tooltip></span></div>'

        }
        var data={
          tags:d.tags,
          instance:d.instance,
          columns: requestcolumns,
          responseHeaderColumns: responseHeaderColumns,
          responseStatuscolumns: responseStatuscolumns,
          responseParametersColumns: responseParametersColumns,
          expanRows: true,
          //接收一个响应信息对象,遍历得到树形结构的值
          multipCode: false,
          multipCodeDatas: [],
          multipData: {},
          page: false,
          hideShow:true
        }
        new Vue({
          el:"#knife4jDocument",
          components:{
            "DataType":dataType
          },
          data(){
            return data
          },
          mounted(){
             //初始化完成
            //赋予点击事件;
            document.getElementById("btnHide").addEventListener("click",function(){
              //隐藏目录
              var doc=document.getElementById("knife4jDoc");
              var docGlobal=document.getElementById("knife4j-doc-m");
              if(doc.style.display=="none"){
                doc.style.display="";
                document.getElementById("btnHide").innerHTML="隐 藏";
                docGlobal.style.width="400px";
                docGlobal.style.height="500px";
              }else{
                doc.style.display="none";
                document.getElementById("btnHide").innerHTML="目 录";
                docGlobal.style.width="52px";
                docGlobal.style.height="35px";
              }
            })
          },
          created(){
           
          },
          methods:{
            genUnionTableKey() {
              var key="param"+new Date().getTime().toString() + Math.floor(Math.random() * 1000000).toString();
              return key;
            },
            formaterJson(json) {
              try {
                if (typeof json != "string") {
                  json = JSON.stringify(json, undefined, 2);
                }
                json = json
                  .replace(/&/g, "&")
                  .replace(/</g, "<")
                  .replace(/>/g, ">");
                return json.replace(
                  /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(s*:)?|\b(true|false|null)\b|-?d+(?:.d*)?(?:[eE][+-]?d+)?)/g,
                  function(match) {
                    var cls = "number";
                    if (/^"/.test(match)) {
                      if (/:$/.test(match)) {
                        cls = "key";
                      } else {
                        cls = "string";
                      }
                    } else if (/true|false/.test(match)) {
                      cls = "boolean";
                    } else if (/null/.test(match)) {
                      cls = "null";
                    }
                    return '<span class="' + cls + '">' + match + "</span>";
                  }
                );
              } catch (error) {
                return json;
              }
            }
          }
        })

      }

      main();
      
      
    <\/script>
  </body>
  </html>`}function _e(t,e,s){return`<!DOCTYPE html>
  <html>
  <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1.0">
      <title>${t}</title>
      <link rel="stylesheet" href="https://lf9-cdn-tos.bytecdntp.com/cdn/expire-1-M/ant-design-vue/1.7.8/antd.min.css" />
      <style>
      ${e}
      </style>
  </head>
  <body>
      <div id="knife4jDocument" class="resume_preview_page" style="margin:10px auto;width:88%">
      <div class="htmledit_views" >
        <a-row>
          <!--基础信息-->
          <a-row>
            <a-col :span="24">
              <div class="title">
                <h2>{{instance.title}}</h2>
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>Description</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.description" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>Author</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.contact" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>Version</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.version" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>Host</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.host" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>basePath</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.basePath" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>serviceUrl</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.termsOfService" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>GroupName</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.name" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>GroupUrl</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.url" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>GroupLocation</h3>
                  </a-col>
                  <a-col :span="19"><span v-html="instance.location" /></a-col>
                </a-row>
                <a-divider class="divider" />
              </div>
              <div class="knife4j-description">
                <a-row class="content-line">
                  <a-col :span="5">
                    <h3>count</h3>
                  </a-col>
                  <a-col :span="19">
                    <a-row class="content-line-count" v-for="param in instance.pathArrs" :key="param.method">
                      <a-col :span="3">
                        {{param.method}}
                      </a-col>
                      <a-col :span="2">
                        <a-tag color="#108ee9">{{param.count}}</a-tag>
                      </a-col>
                      <a-divider class="divider-count" />
                    </a-row>
                  </a-col>
                </a-row>
              </div>
            </a-col>
          </a-row>
    
          <!--目录-->
          <a-row id="knife4j-doc-m" class="knife4j-doc-m">
            <a-row style="float: right;width: 57px;z-index: 10000;overflow: hidden;">
              <a-button type="link" id="btnHide">Hide</a-button>
            </a-row>
            <a-row v-if="hideShow" id="knife4jDoc">
              <ul>
                <li><a href="#knife4jDocument">Home</a></li>
                <li v-for="tag in tags" :key="tag.name">
                  <a :href="'#'+tag.name">{{tag.name}}</a>
                  <ul>
                    <li v-for="c in tag.childrens" :key="c.id"><a :href="'#'+c.operationId">{{c.summary}}</a></li>
                  </ul>
                </li>
              </ul>
            </a-row>
          </a-row>
          <!--分组API信息-->
          <!--遍历tags-->
          <a-row v-for="tag in tags" :key="tag.name">
            <h1 :id="tag.name">{{tag.name}}</h1>
            <div class="knife4j-document" v-for="api in tag.childrens">
              <!--接口基本信息-->
              <a-row>
                <a-row :id="api.operationId" class="knife4j-api-title">
                  <span v-if="api.deprecated" class="knife4j-menu-api-deprecated">
                    {{ api.summary }}
                  </span>
                  <span v-else>
                    {{ api.summary }}
                  </span>
                </a-row>
                <a-row :class="'knife4j-api-' + api.methodType.toLowerCase()">
                  <div class="knife4j-api-summary">
                    <span class="knife4j-api-summary-method">{{ api.methodType }}</span>
                    <span class="knife4j-api-summary-path">{{ api.showUrl }}</span>
                  </div>
                </a-row>
                <a-row class="knife4j-api-row">
                  <a-col :span="12">
                    <a-row>
                      <a-col class="api-basic-title" :span="6">produces</a-col>
                      {{ api.consumes }}
                    </a-row>
                  </a-col>
                  <a-col :span="12">
                    <a-row>
                      <a-col class="api-basic-title" :span="6">consumes</a-col>
                      {{ api.produces }}
                    </a-row>
                  </a-col>
                </a-row>
              </a-row>
              <div v-if="api.author">
                <div class="api-title">
                  Author
                </div>
                <div v-if="api.author" v-html="api.author" class="api-body-desc"></div>
              </div>
              <!--接口描述-->
              <div v-if="api.description">
                <div class="api-title">
                  Note
                </div>
                <div
                  v-if="api.description"
                  v-html="api.description"
                  class="api-body-desc"
                ></div>
              </div>
              <!--请求示例-->
              <div v-if="api.requestValue">
                <div class="api-title">
                  Example
                </div>
                <pre
                  class="knife4j-api-editor-show"
                  v-html="formaterJson(api.requestValue)"
                ></pre>
              </div>
              <div class="api-title">
              Params
              </div>
              <a-table default-expand-all-rows :columns="columns" :data-source="api.reqParameters"
                :row-key="genUnionTableKey"
                size="small"
                :pagination="page" >
                  <template slot="requireTemplate" slot-scope="text">
                    <span v-if="text" style="color:red">{{ text.toLocaleString() }}</span>
                    <span v-else>{{ text.toLocaleString() }}</span>
                  </template>

                  <template slot="typeTemplate" slot-scope="text">
                    <span :class="'knife4j-request-' + text">{{ text }}</span>
                  </template>

                  <template slot="datatypeTemplate" slot-scope="text, record">
                    <data-type :text="text" :record="record"></data-type>
                  </template>
              </a-table>
              <!--响应状态-->
              <div class="api-title">
                Status
              </div>
              <a-table
                :columns="responseStatuscolumns"
                :data-source="api.responseCodes"
                row-key="code"
                size="small"
                :pagination="page"
              >
                <template slot="descriptionTemplate" slot-scope="text">
                  <div v-html="text"></div>
                </template>
              </a-table>
              <!--响应参数-->
              <!--响应参数需要判断是否存在多个code-schema的情况-->
              <div v-if="api.multipartResponseSchema">
                <!--多个响应编码code的情况在离线文档中需要单独遍历分开-->
                <a-tabs v-for="resp in api.multipCodeDatas" :key="resp.code">
                  <a-tab-pane :tab="resp.code">
                    <!--判断响应头-->
                    <div v-if="resp.responseHeaderParameters">
                      <div class="api-title">
                        Response Header
                      </div>
                      <a-table
                        :columns="responseHeaderColumns"
                        :data-source="resp.responseHeaderParameters"
                        row-key="id"
                        size="small"
                        :pagination="page"
                      >
                      </a-table>
                    </div>
                    <!--响应参数-->
                    <div class="api-title">
                      Response Params
                    </div>
                    <a-table
                      :columns="responseParametersColumns"
                      :data-source="resp.data"
                      row-key="id"
                      size="small"
                      :pagination="page"
                    >
                    </a-table>
                    <div class="api-title">
                     Response Example
                    </div>
                    <div class="api-editor-show" v-if="resp.responseBasicType">
                      {{ resp.responseText }}
                    </div>
                    <pre
                      class="knife4j-api-editor-show"
                      v-else
                      v-html="formaterJson(resp.responseValue)"
                    ></pre>
                    <!-- <editor-show :value="resp.responseBasicType ? resp.responseText : resp.responseValue"></editor-show> -->
                    <!-- <editor :value="resp.responseBasicType ? resp.responseText : resp.responseValue" @init="multiResponseSampleEditorInit" lang="json" theme="eclipse" width="100%" :height="editorMultiHeight"></editor> -->
                  </a-tab-pane>
                </a-tabs>
              </div>
              <div v-else>
                <!--判断响应头-->
                <div v-if="api.responseHeaderParameters">
                  <div class="api-title">
                    Response Header
                  </div>
                  <a-table
                    :columns="responseHeaderColumns"
                    :data-source="api.responseHeaderParameters"
                    row-key="id"
                    size="small"
                    :pagination="page"
                  >
                  </a-table>
                </div>
                <!--响应参数-->
                <div class="api-title">
                  Response Params
                </div>
                <a-table
                  :columns="responseParametersColumns"
                  :data-source="api.multipData.data"
                  row-key="id"
                  size="small"
                  :pagination="page"
                >
                </a-table>
                <div class="api-title">
                  Response Example
                </div>
                <div class="api-editor-show" v-if="api.multipData.responseBasicType">
                  {{ api.multipData.responseText }}
                </div>
                <pre
                  class="knife4j-api-editor-show"
                  v-else
                  v-html="formaterJson(api.multipData.responseValue)"
                ></pre>
              </div>
              

            <!--接口遍历结束-->
            </div>
          </a-row>
      </a-row>

      </div>
      </div>
      <script src="https://lf9-cdn-tos.bytecdntp.com/cdn/expire-1-M/vue/2.6.9/vue.js"><\/script>
      <script src="https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-M/ant-design-vue/1.7.8/antd.min.js"><\/script>
      <script type="text/javascript">
      function getData(){
        var datas=${s};
        //console(datas);
        return datas;
      }

      function main(){
        //当前接口json数据
        var d=getData();
        //请求参数table-header
        const requestcolumns = [
          {
            title: "name",
            dataIndex: "name",
            width: "30%"
          },
          {
            title: "description",
            dataIndex: "description",
            width: "25%"
          },
          {
            title: "in",
            dataIndex: "in",
            scopedSlots: { customRender: "typeTemplate" }
          },
          {
            title: "require",
            dataIndex: "require",
            scopedSlots: { customRender: "requireTemplate" }
          },
          {
            title: "type",
            dataIndex: "type",
            scopedSlots: { customRender: "datatypeTemplate" }
          },
          {
            title: "schema",
            dataIndex: "schemaValue",
            width: "15%"
          }
        ];
        //响应状态table-header
        const responseStatuscolumns = [
          {
            title: "code",
            dataIndex: "code",
            width: "20%"
          },
          {
            title: "description",
            dataIndex: "description",
            width: "55%",
            scopedSlots: { customRender: "descriptionTemplate" }
          },
          {
            title: "schema",
            dataIndex: "schema"
          }
        ];
        //响应头-header
        const responseHeaderColumns = [
          {
            title: "name",
            dataIndex: "name",
            width: "30%"
          },
          {
            title: "description",
            dataIndex: "description",
            width: "55%"
          },
          {
            title: "type",
            dataIndex: "type"
          }
        ];
        const responseParametersColumns = [
          {
            title: "name",
            dataIndex: "name",
            width: "35%"
          },
          {
            title: "description",
            dataIndex: "description",
            width: "40%"
          },
          {
            title: "type",
            dataIndex: "type"
          },
          {
            title: "schema",
            dataIndex: "schemaValue",
            width: "15%"
          }
        ];
        //dataType组件
        var dataType={
          name: "DataType",
          props: {
            text: {
              type: String,
              required: true
            },
            record: {
              type: Object,
              required: true
            }
          },
          data:function(){
            return {
               validators: []
            }
          },
          created() {
            this.intiValidator();
          },
          methods: {
            intiValidator() {
              var that = this;
              const record = this.record;
              if (record.validateInstance != null) {
                var len = that.getJsonKeyLength(record.validateInstance);
                var _size = 0;
                for (var k in record.validateInstance) {
                  var str = k + ":" + record.validateInstance[k];
                  that.validators.push({ key: k, val: str });
                }
              }
            },
            getJsonKeyLength(json) {
              var size = 0;
              if (json != null) {
                for (var key in json) {
                  if (json.hasOwnProperty(key)) size++;
                }
              }
              return size;
            }
          },
          template:'<div><span v-if="!record.validateStatus">{{text}}</span><span v-else class="knife4j-request-validate-jsr"><a-tooltip placement="right"><template slot="title"><div v-for="pt in validators" :key="pt.key">{{pt.val}}</div></template>{{text}}</a-tooltip></span></div>'

        }
        var data={
          tags:d.tags,
          instance:d.instance,
          columns: requestcolumns,
          responseHeaderColumns: responseHeaderColumns,
          responseStatuscolumns: responseStatuscolumns,
          responseParametersColumns: responseParametersColumns,
          expanRows: true,
          //接收一个响应信息对象,遍历得到树形结构的值
          multipCode: false,
          multipCodeDatas: [],
          multipData: {},
          page: false,
          hideShow:true
        }
        new Vue({
          el:"#knife4jDocument",
          components:{
            "DataType":dataType
          },
          data(){
            return data
          },
          mounted(){
             //初始化完成
            //赋予点击事件;
            document.getElementById("btnHide").addEventListener("click",function(){
              //隐藏目录
              var doc=document.getElementById("knife4jDoc");
              var docGlobal=document.getElementById("knife4j-doc-m");
              if(doc.style.display=="none"){
                doc.style.display="";
                document.getElementById("btnHide").innerHTML="Hide";
                docGlobal.style.width="400px";
                docGlobal.style.height="500px";
              }else{
                doc.style.display="none";
                document.getElementById("btnHide").innerHTML="Home";
                docGlobal.style.width="52px";
                docGlobal.style.height="35px";
              }
            })
          },
          created(){
           
          },
          methods:{
            genUnionTableKey() {
              var key="param"+new Date().getTime().toString() + Math.floor(Math.random() * 1000000).toString();
              return key;
            },
            formaterJson(json) {
              try {
                if (typeof json != "string") {
                  json = JSON.stringify(json, undefined, 2);
                }
                json = json
                  .replace(/&/g, "&")
                  .replace(/</g, "<")
                  .replace(/>/g, ">");
                return json.replace(
                  /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(s*:)?|\b(true|false|null)\b|-?d+(?:.d*)?(?:[eE][+-]?d+)?)/g,
                  function(match) {
                    var cls = "number";
                    if (/^"/.test(match)) {
                      if (/:$/.test(match)) {
                        cls = "key";
                      } else {
                        cls = "string";
                      }
                    } else if (/true|false/.test(match)) {
                      cls = "boolean";
                    } else if (/null/.test(match)) {
                      cls = "null";
                    }
                    return '<span class="' + cls + '">' + match + "</span>";
                  }
                );
              } catch (error) {
                return json;
              }
            }
          }
        })

      }

      main();
      
      
    <\/script>
  </body>
  </html>`}function We(t){const e=[];return t!=null&&t!=null&&(Ae(t,e),Ie(t,e),Fe(t,e)),e.join(`
`)}function h(t){t.push(`
`)}function Ae(t,e){e.push("# "+t.title),h(e),e.push("**简介**:"+t.description),h(e),e.push("**HOST**:"+t.host),h(e),e.push("**联系人**:"+t.contact),h(e),e.push("**Version**:"+t.version),h(e),e.push("**接口路径**:"+t.url),h(e),e.push("[TOC]"),h(e)}function Fe(t,e){i.checkUndefined(t.markdownFiles)&&t.markdownFiles.length>0&&(h(e),e.push("# 附录"),t.markdownFiles.forEach(function(s){h(e),i.arrNotEmpty(s.children)&&(e.push("## "+s.name),h(e),s.children.forEach(a=>{e.push("### "+a.title),e.push(a.content)}))}))}function Ie(t,e){t.tags!=null&&t.tags!=null&&(e.push(`
`),t.tags.forEach(function(s){h(e),e.push("# "+s.name),s.childrens!=null&&s.childrens!=null&&s.childrens.length>0?s.childrens.forEach(function(a){Je(a,e)}):e.push("暂无接口文档")}))}function Je(t,e){h(e),e.push("## "+t.summary),h(e),e.push("**接口地址**:`"+t.showUrl+"`"),h(e),e.push("**请求方式**:`"+t.methodType+"`"),h(e),e.push("**请求数据类型**:`"+i.toString(t.consumes,"*")+"`"),h(e),e.push("**响应数据类型**:`"+i.toString(t.produces,"*")+"`"),h(e),i.strNotBlank(t.author)&&(e.push("**开发者**:"+i.toString(t.author,"暂无")),h(e)),e.push("**接口描述**:"+i.toString(t.description,"暂无")),i.checkUndefined(t.requestValue)&&(h(e),e.push("**请求示例**:"),h(e),e.push("```javascript"),e.push(t.requestValue),e.push("```")),Ye(t,e),Ge(t,e),Ze(t,e)}function Ge(t,e){i.checkUndefined(t.responseCodes)&&t.responseCodes.length>0&&(h(e),e.push("**响应状态**:"),h(e),e.push("| 状态码 | 说明 | schema |"),e.push("| -------- | -------- | ----- | "),t.responseCodes.forEach(function(s){e.push("|"+i.toString(s.code,"")+"|"+i.toString(s.description,"")+"|"+i.toString(s.schema,"")+"|")}))}function Ke(t,e){i.checkUndefined(t)&&t.length>0&&(h(e),e.push("**响应Header**:"),h(e),e.push("| 参数名称 | 参数说明 | 数据类型 |"),e.push("| -------- | -------- | ----- | "),t.forEach(function(s){e.push("|"+i.toString(s.name,"")+"|"+i.toString(s.description,"")+"|"+i.toString(s.type,"")+"|")}))}function Ze(t,e){if(t.multipartResponseSchema){const s=t.multipCodeDatas;i.arrNotEmpty(s)&&s.forEach(function(a){h(e),e.push("**响应状态码-"+i.toString(a.code,"")+"**:"),C(a,e)})}else C(t.multipData,e)}function C(t,e){Ke(t.responseHeaderParameters,e),h(e),e.push("**响应参数**:"),h(e),i.arrNotEmpty(t.data)?(e.push("| 参数名称 | 参数说明 | 类型 | schema |"),e.push("| -------- | -------- | ----- |----- | "),t.data.forEach(function(s){s.level=1,e.push("|"+M(s)+"|"+i.toString(s.description,"")+"|"+i.toString(s.type,"")+"|"+i.toString(s.schemaValue,"")+"|"),ie(s.children,e,s.level+1)})):e.push("暂无"),h(e),e.push("**响应示例**:"),t.responseBasicType?(e.push("```text"),e.push(t.responseText),e.push("```")):(e.push("```javascript"),e.push(t.responseValue),e.push("```"))}function Ye(t,e){let s=t.reqParameters;h(e),e.push("**请求参数**:"),i.arrNotEmpty(s)?(h(e),e.push("| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |"),e.push("| -------- | -------- | ----- | -------- | -------- | ------ |"),ae(s,e,1)):(h(e),e.push("暂无"))}function ie(t,e,s){t!=null&&t!=null&&t.length>0&&t.forEach(function(a){a.level=s,e.push("|"+M(a)+"|"+i.toString(a.description,"")+"|"+i.toString(a.type,"")+"|"+i.toString(a.schemaValue,"")+"|"),ie(a.children,e,a.level+1)})}function ae(t,e,s){t!=null&&t!=null&&t.length>0&&t.forEach(function(a){a.level=s,e.push("|"+M(a)+"|"+i.toString(a.description,"")+"|"+i.toString(a.in,"")+"|"+i.toString(a.require,"")+"|"+i.toString(a.type,"")+"|"+i.toString(a.schemaValue,"")+"|"),ae(a.children,e,a.level+1)})}function M(t){const e=[];for(let a=1;a<t.level;a++)e.push("&emsp;&emsp;");return e.join("")+t.name}B.setOptions({gfm:!0,tables:!0,breaks:!1,pedantic:!1,sanitize:!1,smartLists:!0,smartypants:!1});function Xe(t){const e=[];return t!=null&&t!=null&&(Qe(e),Ce(t,e),tt(t,e),et(t,e),ke(e)),e.join(`
`)}function b(t){t.push(`
`)}function Qe(t){t.push(`<!DOCTYPE HTML PUBLIC "-// W3C//DTD HTML 4.0 Transitional//EN">
  <html>
  <head>
      <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
      <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
      <title>导出Swagger文档到Word</title>
      <script src="https:// cdn.bootcss.com/jquery/3.2.1/jquery.min.js"><\/script>
      <style type="text/css">
          .knife4j-word-body{
              width: 90%;
              margin: 20px auto;
              font-family:"宋体";
              font-size: 16px;
          }
          .knife4j-word-row{
              position: relative;
              height: auto;
              margin-right: 0;
              margin-left: 0;
              zoom: 1;
              display: block;
              box-sizing: border-box;
          }
          .knife4j-word-line{
              height: 35px;
              line-height:35px;
          }
          .knife4j-word-divider{
              height: 1px;
              background: #e8e8e8;
              border-bottom: 1px solid #e8e8e8;
          }
          .knife4j-word-title{
              font-weight: 600;
              font-size: 18px;
              margin-top: 15px;
              border-left: 3px solid #00ab6d;
          }
          .knife4j-word-api{
              margin-top: 10px;
          }
          .knife4j-word-content{
              margin-top: 10px;
          }
          .knife4j-word-code-editor{
              border: #ccc 1px solid;
              border-left-width: 4px;
              background-color: #fefefe;
              box-shadow: 0 0 4px #eee;
              word-break: break-all;
              word-wrap: break-word;
              color: #444;
          }
          .knife4j-word-code-editor .string { color: green; }        /*字符串的样式*/
          .knife4j-word-code-editor .number { color: darkorange; }    /*数字的样式*/
          .knife4j-word-code-editor .boolean { color: blue; }        /*布尔型数据的样式*/
          .knife4j-word-code-editor .null { color: magenta; }        /*null值的样式*/
          .knife4j-word-code-editor .key { color: red; }            /*key值的样式*/
          .knife4j-word-method{
              font-size: 14px;
              font-weight: 600;
              margin-right: 10px;
              text-align: center;
              border-radius: 3px;
              text-shadow: 0 1px 0 rgba(0, 0, 0, 0.1);
          }
          .knife4j-word-table{
              width: 120%;
              border: 1px solid #c7c4c4;
              border-collapse: collapse;
          }
          .knife4j-word-table tr{
              border: 1px solid #c7c4c4;
              height: 40px;
          }
          .knife4j-word-table th{
              border: 1px solid #c7c4c4;
              background-color: #dfdada;
          }
          .knife4j-word-table td{
              border: 1px solid #c7c4c4;
          }
      </style>
  </head>
  <body>
  <div class="knife4j-word-body">`)}function ke(t){t.push("</div></body></html>")}function Ce(t,e){e.push("<h1>1.项目说明</h1>"),e.push('<div class="knife4j-word-row">'),e.push('<div class="knife4j-word-line"><strong>标题</strong>:'+t.title+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>简介</strong>:'+t.description+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>作者</strong>:<code>'+t.contact+"</code></div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>HOST</strong>:'+t.host+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>basePath</strong>:'+t.basePath+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>termsOfService</strong>:'+t.termsOfService+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>联系人</strong>:'+t.contact+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>Version</strong>:'+t.version+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>GroupName</strong>:'+t.name+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>分组Url</strong>:'+t.url+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>分组Location</strong>:'+t.location+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push("</div>")}function et(t,e){i.checkUndefined(t.markdownFiles)&&i.arrNotEmpty(t.markdownFiles)&&(b(e),e.push("<h1>3.附录</h1>"),t.markdownFiles.forEach(function(s,a){b(e);const x="3."+(a+1)+s.name;e.push("<h2>"+x+"</h2>"),i.arrNotEmpty(s.children)&&s.children.forEach(v=>{e.push("<h3>"+v.title+"</h3>"),e.push('<div class="knife4j-word-content">'),i.strNotBlank(v.content)&&e.push(B.parse(v.content)),e.push("</div>")})}))}function tt(t,e){t.tags!=null&&t.tags!=null&&(e.push(`
`),e.push("<h1>2.接口列表</h1>"),t.tags.forEach(function(s,a){const x="2."+(parseInt(a)+1),v=x+s.name;e.push("<h2>"+v+"</h2>"),b(e),s.childrens!=null&&s.childrens!=null&&s.childrens.length>0?s.childrens.forEach(function(P,q){const E=q+1;st(P,e,x,E)}):e.push("暂无接口文档")}))}function st(t,e,s,a){b(e);const m=s+"."+a+t.summary;e.push("<h3>"+m+"</h3>"),e.push('<div class="knife4j-word-api">'),e.push('<div class="knife4j-word-title">接口地址</div>'),e.push('<div class="knife4j-word-content"><span class="knife4j-word-method">'+t.methodType+"</span>&nbsp;&nbsp;<code>"+t.showUrl+"</code></div>"),e.push('<div class="knife4j-word-title">接口描述</div>'),e.push('<div class="knife4j-word-content">'+i.toString(t.description,"暂无")+"</div>"),e.push('<div class="knife4j-word-title">请求数据类型</div>'),e.push('<div class="knife4j-word-content"><code>'+i.toString(t.consumes,"*")+"</code></div>"),e.push('<div class="knife4j-word-title">响应数据类型</div>'),e.push('<div class="knife4j-word-content"><code>'+i.toString(t.produces,"*")+"</code></div>"),i.strNotBlank(t.author)&&(e.push('<div class="knife4j-word-title">开发者</div>'),e.push('<div class="knife4j-word-content">'+i.toString(t.author,"暂无")+"</div>")),i.checkUndefined(t.requestValue)&&(e.push('<div class="knife4j-word-title">请求示例</div>'),e.push('<div class="knife4j-word-content">'),e.push('<pre class="knife4j-word-code-editor">'),t.xmlRequest?e.push(t.requestValue):e.push(ne(t.requestValue)),e.push("</pre>"),e.push("</div>")),dt(t,e),it(t,e),rt(t,e),e.push("</div>")}function it(t,e){i.checkUndefined(t.responseCodes)&&t.responseCodes.length>0&&(b(e),e.push('<div class="knife4j-word-title">响应状态</div><br/>'),e.push('<div class="knife4j-word-content">'),e.push('<table class="knife4j-word-table">'),e.push("<thead><tr><th>状态码</th><th>说明</th><th>schema</th></tr></thead>"),e.push("<tbody>"),b(e),t.responseCodes.forEach(function(s){e.push("<tr>"),e.push("<td>"+i.toString(s.code,"")+"</td>"),e.push("<td>"+i.toString(s.description,"")+"</td>"),e.push("<td>"+i.toString(s.schema,"")+"</td>"),e.push("</tr>")}),e.push("</tbody>"),e.push("</table><br/>"),e.push("</div>"))}function at(t,e){i.checkUndefined(t)&&i.arrNotEmpty(t)&&(b(e),e.push('<div class="knife4j-word-title">响应Header</div>'),b(e),e.push('<div class="knife4j-word-content">'),e.push('<table class="knife4j-word-table">'),e.push("<thead><tr><th>参数名称</th><th>参数说明</th><th>类型</th></tr></thead>"),e.push("<tbody>"),t.forEach(function(s){e.push("<tr>"),e.push("<td>"+i.toString(s.name,"")+"</td>"),e.push("<td>"+i.toString(s.description,"")+"</td>"),e.push("<td>"+i.toString(s.type,"")+"</td>"),e.push("</tr>")}),e.push("</tbody>"),e.push("</table>"),e.push("</div>"))}function rt(t,e){if(t.multipartResponseSchema){const s=t.multipCodeDatas;i.arrNotEmpty(s)&&s.forEach(function(a){b(e),e.push('<div class="knife4j-word-title">响应状态码-'+i.toString(a.code,"")+"</div>"),ee(a,e)})}else ee(t.multipData,e)}function ee(t,e){at(t.responseHeaderParameters,e),b(e),e.push('<div class="knife4j-word-title">响应参数</div>'),b(e),e.push('<div class="knife4j-word-content">'),e.push('<table class="knife4j-word-table">'),e.push("<thead><tr><th>参数名称</th><th>参数说明</th><th>类型</th><th>schema</th></tr></thead>"),e.push("<tbody>"),i.arrNotEmpty(t.data)?t.data.forEach(function(s){s.level=1,e.push("<tr>"),e.push("<td>"+$(s)+"</td>"),e.push("<td>"+i.toString(s.description,"")+"</td>"),e.push("<td>"+i.toString(s.type,"")+"</td>"),e.push("<td>"+i.toString(s.schemaValue,"")+"</td>"),e.push("</tr>"),re(s.children,e,s.level+1)}):e.push('<tr><td colspan="4">暂无</td></tr>'),e.push("</tbody>"),e.push("</table>"),e.push("</div>"),b(e),e.push('<div class="knife4j-word-title">响应示例</div>'),e.push('<div class="knife4j-word-content"><pre class="knife4j-word-code-editor">'),t.responseBasicType?e.push(t.responseText):e.push(ne(t.responseValue)),e.push("</pre></div>")}function dt(t,e){let s=t.reqParameters;b(e),e.push('<div class="knife4j-word-title">请求参数</div><br/>'),e.push('<div class="knife4j-word-content">'),e.push('<table class="knife4j-word-table">'),e.push("<thead><tr><th>参数名称</th><th>参数说明</th><th>请求类型</th><th>必须</th><th>数据类型</th><th>schema</th></tr></thead>"),e.push("<tbody>"),i.arrNotEmpty(s)?de(s,e,1):e.push('<tr><td colspan="6">暂无</td></tr>'),e.push("</tbody>"),e.push("</table>"),e.push("</div>")}function re(t,e,s){t!=null&&t!=null&&t.length>0&&t.forEach(function(a){a.level=s,e.push("<tr>"),e.push("<td>"+$(a)+"</td>"),e.push("<td>"+i.toString(a.description,"")+"</td>"),e.push("<td>"+i.toString(a.type,"")+"</td>"),e.push("<td>"+i.toString(a.schemaValue,"")+"</td>"),e.push("</tr>"),re(a.children,e,a.level+1)})}function de(t,e,s){t!=null&&t!=null&&t.length>0&&t.forEach(function(a){a.level=s,e.push("<tr>"),e.push("<td>"+$(a)+"</td>"),e.push("<td>"+i.toString(a.description,"")+"</td>"),e.push("<td>"+i.toString(a.in,"")+"</td>"),e.push("<td>"+i.toString(a.require,"")+"</td>"),e.push("<td>"+i.toString(a.type,"")+"</td>"),e.push("<td>"+i.toString(a.schemaValue,"")+"</td>"),e.push("</tr>"),de(a.children,e,a.level+1)})}function $(t){const e=[];for(let a=1;a<t.level;a++)e.push("&nbsp;");return e.join("")+t.name}function ne(t){try{return typeof t!="string"&&(t=JSON.stringify(t,void 0,2)),t=t.replace(/&/g,"&").replace(/</g,"<").replace(/>/g,">"),t.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,function(e){let s="number";return/^"/.test(e)?/:$/.test(e)?s="key":s="string":/true|false/.test(e)?s="boolean":/null/.test(e)&&(s="null"),'<span class="'+s+'">'+e+"</span>"})}catch(e){return t}}B.setOptions({gfm:!0,tables:!0,breaks:!1,pedantic:!1,sanitize:!1,smartLists:!0,smartypants:!1});function nt(t){const e=[];return t!=null&&t!=null&&(pt(e),ht(t,e),ot(t,e),ut(t,e),ct(e)),e.join(`
`)}function j(t){t.push(`
`)}function pt(t){t.push(`<!DOCTYPE HTML PUBLIC "-// W3C//DTD HTML 4.0 Transitional//EN">
  <html>
  <head>
      <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
      <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
      <title>Export Word API</title>
      <script src="https:// cdn.bootcss.com/jquery/3.2.1/jquery.min.js"><\/script>
      <style type="text/css">
          .knife4j-word-body{
              width: 90%;
              margin: 20px auto;
              font-family:"宋体";
              font-size: 16px;
          }
          .knife4j-word-row{
              position: relative;
              height: auto;
              margin-right: 0;
              margin-left: 0;
              zoom: 1;
              display: block;
              box-sizing: border-box;
          }
          .knife4j-word-line{
              height: 35px;
              line-height:35px;
          }
          .knife4j-word-divider{
              height: 1px;
              background: #e8e8e8;
              border-bottom: 1px solid #e8e8e8;
          }
          .knife4j-word-title{
              font-weight: 600;
              font-size: 18px;
              margin-top: 15px;
              border-left: 3px solid #00ab6d;
          }
          .knife4j-word-api{
              margin-top: 10px;
          }
          .knife4j-word-content{
              margin-top: 10px;
          }
          .knife4j-word-code-editor{
              border: #ccc 1px solid;
              border-left-width: 4px;
              background-color: #fefefe;
              box-shadow: 0 0 4px #eee;
              word-break: break-all;
              word-wrap: break-word;
              color: #444;
          }
          .knife4j-word-code-editor .string { color: green; }        /*字符串的样式*/
          .knife4j-word-code-editor .number { color: darkorange; }    /*数字的样式*/
          .knife4j-word-code-editor .boolean { color: blue; }        /*布尔型数据的样式*/
          .knife4j-word-code-editor .null { color: magenta; }        /*null值的样式*/
          .knife4j-word-code-editor .key { color: red; }            /*key值的样式*/
          .knife4j-word-method{
              font-size: 14px;
              font-weight: 600;
              margin-right: 10px;
              text-align: center;
              border-radius: 3px;
              text-shadow: 0 1px 0 rgba(0, 0, 0, 0.1);
          }
          .knife4j-word-table{
              width: 120%;
              border: 1px solid #c7c4c4;
              border-collapse: collapse;
          }
          .knife4j-word-table tr{
              border: 1px solid #c7c4c4;
              height: 40px;
          }
          .knife4j-word-table th{
              border: 1px solid #c7c4c4;
              background-color: #dfdada;
          }
          .knife4j-word-table td{
              border: 1px solid #c7c4c4;
          }
      </style>
  </head>
  <body>
  <div class="knife4j-word-body">`)}function ct(t){t.push("</div></body></html>")}function ht(t,e){e.push("<h1>1.Project</h1>"),e.push('<div class="knife4j-word-row">'),e.push('<div class="knife4j-word-line"><strong>title</strong>:'+t.title+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>Description</strong>:'+t.description+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>Author</strong>:<code>'+t.contact+"</code></div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>HOST</strong>:'+t.host+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>basePath</strong>:'+t.basePath+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>termsOfService</strong>:'+t.termsOfService+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>Concat</strong>:'+t.contact+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>Version</strong>:'+t.version+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>GroupName</strong>:'+t.name+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>Group Url</strong>:'+t.url+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push('<div class="knife4j-word-line"><strong>Location</strong>:'+t.location+"</div>"),e.push('<div class="knife4j-word-divider"></div>'),e.push("</div>")}function ut(t,e){i.checkUndefined(t.markdownFiles)&&i.arrNotEmpty(t.markdownFiles)&&(j(e),e.push("<h1>3.appendix</h1>"),t.markdownFiles.forEach(function(s,a){j(e);const x="3."+(a+1)+s.name;e.push("<h2>"+x+"</h2>"),i.arrNotEmpty(s.children)&&s.children.forEach(v=>{e.push("<h3>"+v.title+"</h3>"),e.push('<div class="knife4j-word-content">'),i.strNotBlank(v.content)&&e.push(B.parse(v.content)),e.push("</div>")})}))}function ot(t,e){t.tags!=null&&t.tags!=null&&(e.push(`
`),e.push("<h1>2.Interface list</h1>"),t.tags.forEach(function(s,a){const x="2."+(parseInt(a)+1),v=x+s.name;e.push("<h2>"+v+"</h2>"),j(e),s.childrens!=null&&s.childrens!=null&&s.childrens.length>0?s.childrens.forEach(function(P,q){const E=q+1;lt(P,e,x,E)}):e.push("None")}))}function lt(t,e,s,a){j(e);const m=s+"."+a+t.summary;e.push("<h3>"+m+"</h3>"),e.push('<div class="knife4j-word-api">'),e.push('<div class="knife4j-word-title">method</div>'),e.push('<div class="knife4j-word-content"><span class="knife4j-word-method">'+t.methodType+"</span>&nbsp;&nbsp;<code>"+t.showUrl+"</code></div>"),e.push('<div class="knife4j-word-title">Note</div>'),e.push('<div class="knife4j-word-content">'+i.toString(t.description,"暂无")+"</div>"),e.push('<div class="knife4j-word-title">Produces</div>'),e.push('<div class="knife4j-word-content"><code>'+i.toString(t.consumes,"*")+"</code></div>"),e.push('<div class="knife4j-word-title">Consumes</div>'),e.push('<div class="knife4j-word-content"><code>'+i.toString(t.produces,"*")+"</code></div>"),i.strNotBlank(t.author)&&(e.push('<div class="knife4j-word-title">Developer</div>'),e.push('<div class="knife4j-word-content">'+i.toString(t.author,"暂无")+"</div>")),i.checkUndefined(t.requestValue)&&(e.push('<div class="knife4j-word-title">Example</div>'),e.push('<div class="knife4j-word-content">'),e.push('<pre class="knife4j-word-code-editor">'),t.xmlRequest?e.push(t.requestValue):e.push(he(t.requestValue)),e.push("</pre>"),e.push("</div>")),yt(t,e),ft(t,e),gt(t,e),e.push("</div>")}function ft(t,e){i.checkUndefined(t.responseCodes)&&t.responseCodes.length>0&&(j(e),e.push('<div class="knife4j-word-title">Status</div><br/>'),e.push('<div class="knife4j-word-content">'),e.push('<table class="knife4j-word-table">'),e.push("<thead><tr><th>code</th><th>description</th><th>schema</th></tr></thead>"),e.push("<tbody>"),j(e),t.responseCodes.forEach(function(s){e.push("<tr>"),e.push("<td>"+i.toString(s.code,"")+"</td>"),e.push("<td>"+i.toString(s.description,"")+"</td>"),e.push("<td>"+i.toString(s.schema,"")+"</td>"),e.push("</tr>")}),e.push("</tbody>"),e.push("</table><br/>"),e.push("</div>"))}function vt(t,e){i.checkUndefined(t)&&i.arrNotEmpty(t)&&(j(e),e.push('<div class="knife4j-word-title">响应Header</div>'),j(e),e.push('<div class="knife4j-word-content">'),e.push('<table class="knife4j-word-table">'),e.push("<thead><tr><th>name</th><th>description</th><th>type</th></tr></thead>"),e.push("<tbody>"),t.forEach(function(s){e.push("<tr>"),e.push("<td>"+i.toString(s.name,"")+"</td>"),e.push("<td>"+i.toString(s.description,"")+"</td>"),e.push("<td>"+i.toString(s.type,"")+"</td>"),e.push("</tr>")}),e.push("</tbody>"),e.push("</table>"),e.push("</div>"))}function gt(t,e){if(t.multipartResponseSchema){const s=t.multipCodeDatas;i.arrNotEmpty(s)&&s.forEach(function(a){j(e),e.push('<div class="knife4j-word-title">code-'+i.toString(a.code,"")+"</div>"),te(a,e)})}else te(t.multipData,e)}function te(t,e){vt(t.responseHeaderParameters,e),j(e),e.push('<div class="knife4j-word-title">Response Params</div>'),j(e),e.push('<div class="knife4j-word-content">'),e.push('<table class="knife4j-word-table">'),e.push("<thead><tr><th>name</th><th>description</th><th>type</th><th>schema</th></tr></thead>"),e.push("<tbody>"),i.arrNotEmpty(t.data)?t.data.forEach(function(s){s.level=1,e.push("<tr>"),e.push("<td>"+_(s)+"</td>"),e.push("<td>"+i.toString(s.description,"")+"</td>"),e.push("<td>"+i.toString(s.type,"")+"</td>"),e.push("<td>"+i.toString(s.schemaValue,"")+"</td>"),e.push("</tr>"),pe(s.children,e,s.level+1)}):e.push('<tr><td colspan="4">None</td></tr>'),e.push("</tbody>"),e.push("</table>"),e.push("</div>"),j(e),e.push('<div class="knife4j-word-title">Response Example</div>'),e.push('<div class="knife4j-word-content"><pre class="knife4j-word-code-editor">'),t.responseBasicType?e.push(t.responseText):e.push(he(t.responseValue)),e.push("</pre></div>")}function yt(t,e){let s=t.reqParameters;j(e),e.push('<div class="knife4j-word-title">Params</div><br/>'),e.push('<div class="knife4j-word-content">'),e.push('<table class="knife4j-word-table">'),e.push("<thead><tr><th>name</th><th>description</th><th>type</th><th>require</th><th>type</th><th>schema</th></tr></thead>"),e.push("<tbody>"),i.arrNotEmpty(s)?ce(s,e,1):e.push('<tr><td colspan="6">None</td></tr>'),e.push("</tbody>"),e.push("</table>"),e.push("</div>")}function pe(t,e,s){t!=null&&t!=null&&t.length>0&&t.forEach(function(a){a.level=s,e.push("<tr>"),e.push("<td>"+_(a)+"</td>"),e.push("<td>"+i.toString(a.description,"")+"</td>"),e.push("<td>"+i.toString(a.type,"")+"</td>"),e.push("<td>"+i.toString(a.schemaValue,"")+"</td>"),e.push("</tr>"),pe(a.children,e,a.level+1)})}function ce(t,e,s){t!=null&&t!=null&&t.length>0&&t.forEach(function(a){a.level=s,e.push("<tr>"),e.push("<td>"+_(a)+"</td>"),e.push("<td>"+i.toString(a.description,"")+"</td>"),e.push("<td>"+i.toString(a.in,"")+"</td>"),e.push("<td>"+i.toString(a.require,"")+"</td>"),e.push("<td>"+i.toString(a.type,"")+"</td>"),e.push("<td>"+i.toString(a.schemaValue,"")+"</td>"),e.push("</tr>"),ce(a.children,e,a.level+1)})}function _(t){const e=[];for(let a=1;a<t.level;a++)e.push("&nbsp;");return e.join("")+t.name}function he(t){try{return typeof t!="string"&&(t=JSON.stringify(t,void 0,2)),t=t.replace(/&/g,"&").replace(/</g,"<").replace(/>/g,">"),t.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,function(e){let s="number";return/^"/.test(e)?/:$/.test(e)?s="key":s="string":/true|false/.test(e)?s="boolean":/null/.test(e)&&(s="null"),'<span class="'+s+'">'+e+"</span>"})}catch(e){return t}}function bt(t){const e=[];return t!=null&&t!=null&&(jt(t,e),mt(t,e),xt(t,e)),e.join(`
`)}function u(t){t.push(`
`)}function jt(t,e){e.push("# "+t.title),u(e),e.push("**Description**:"+t.description),u(e),e.push("**HOST**:"+t.host),u(e),e.push("**Contacts**:"+t.contact),u(e),e.push("**Version**:"+t.version),u(e),e.push("**URL**:"+t.url),u(e),e.push("[TOC]"),u(e)}function xt(t,e){i.checkUndefined(t.markdownFiles)&&t.markdownFiles.length>0&&(u(e),e.push("# appendix"),t.markdownFiles.forEach(function(s){u(e),i.arrNotEmpty(s.children)&&(e.push("## "+s.name),u(e),s.children.forEach(a=>{e.push("### "+a.title),e.push(a.content)}))}))}function mt(t,e){t.tags!=null&&t.tags!=null&&(e.push(`
`),t.tags.forEach(function(s){u(e),e.push("# "+s.name),s.childrens!=null&&s.childrens!=null&&s.childrens.length>0?s.childrens.forEach(function(a){St(a,e)}):e.push("None")}))}function St(t,e){u(e),e.push("## "+t.summary),u(e),e.push("**url**:`"+t.showUrl+"`"),u(e),e.push("**method**:`"+t.methodType+"`"),u(e),e.push("**produces**:`"+i.toString(t.consumes,"*")+"`"),u(e),e.push("**consumes**:`"+i.toString(t.produces,"*")+"`"),u(e),i.strNotBlank(t.author)&&(e.push("**author**:"+i.toString(t.author,"暂无")),u(e)),e.push("**Note**:"+i.toString(t.description,"暂无")),i.checkUndefined(t.requestValue)&&(u(e),e.push("**Example**:"),u(e),e.push("```javascript"),e.push(t.requestValue),e.push("```")),Rt(t,e),Tt(t,e),Pt(t,e)}function Tt(t,e){i.checkUndefined(t.responseCodes)&&t.responseCodes.length>0&&(u(e),e.push("**Status**:"),u(e),e.push("| code | description | schema |"),e.push("| -------- | -------- | ----- | "),t.responseCodes.forEach(function(s){e.push("|"+i.toString(s.code,"")+"|"+i.toString(s.description,"")+"|"+i.toString(s.schema,"")+"|")}))}function Et(t,e){i.checkUndefined(t)&&t.length>0&&(u(e),e.push("**Response Header**:"),u(e),e.push("| name | description | type |"),e.push("| -------- | -------- | ----- | "),t.forEach(function(s){e.push("|"+i.toString(s.name,"")+"|"+i.toString(s.description,"")+"|"+i.toString(s.type,"")+"|")}))}function Pt(t,e){if(t.multipartResponseSchema){const s=t.multipCodeDatas;i.arrNotEmpty(s)&&s.forEach(function(a){u(e),e.push("**code-"+i.toString(a.code,"")+"**:"),se(a,e)})}else se(t.multipData,e)}function se(t,e){Et(t.responseHeaderParameters,e),u(e),e.push("**Response Params**:"),u(e),i.arrNotEmpty(t.data)?(e.push("| name | description | type | schema |"),e.push("| -------- | -------- | ----- |----- | "),t.data.forEach(function(s){s.level=1,e.push("|"+W(s)+"|"+i.toString(s.description,"")+"|"+i.toString(s.type,"")+"|"+i.toString(s.schemaValue,"")+"|"),ue(s.children,e,s.level+1)})):e.push("None"),u(e),e.push("**Response Example**:"),t.responseBasicType?(e.push("```text"),e.push(t.responseText),e.push("```")):(e.push("```javascript"),e.push(t.responseValue),e.push("```"))}function Rt(t,e){let s=t.reqParameters;u(e),e.push("**Params**:"),i.arrNotEmpty(s)?(u(e),e.push("| name | description | in    | require | type | schema |"),e.push("| -------- | -------- | ----- | -------- | -------- | ------ |"),oe(s,e,1)):(u(e),e.push("暂无"))}function ue(t,e,s){t!=null&&t!=null&&t.length>0&&t.forEach(function(a){a.level=s,e.push("|"+W(a)+"|"+i.toString(a.description,"")+"|"+i.toString(a.type,"")+"|"+i.toString(a.schemaValue,"")+"|"),ue(a.children,e,a.level+1)})}function oe(t,e,s){t!=null&&t!=null&&t.length>0&&t.forEach(function(a){a.level=s,e.push("|"+W(a)+"|"+i.toString(a.description,"")+"|"+i.toString(a.in,"")+"|"+i.toString(a.require,"")+"|"+i.toString(a.type,"")+"|"+i.toString(a.schemaValue,"")+"|"),oe(a.children,e,a.level+1)})}function W(t){const e=[];for(let a=1;a<t.level;a++)e.push("&emsp;&emsp;");return e.join("")+t.name}const Dt=["innerHTML"],qt=["innerHTML"],Nt=["id"],Vt={__name:"OfficelineDocument",props:{data:{type:Object}},setup(t){const e=t,s=Ne(),{language:a,swagger:m,swaggerCurrentInstance:x}=Ve(Oe()),v=V(!1),P=V([]),q=V("DownloadHtml"),E=V(""),le=V(!1);function N(){return s.messages.value[a.value]}function fe(){const r=O.globalTreeTableModelParams+e.data.instance.id;U.setValue(r,e.data.instance.swaggerTreeTableModels)}function A(r){let d=r.children;return i.checkUndefined(d)||(d=null),{children:d,childrenTypes:r.childrenTypes,def:r.def,description:r.description,enum:r.enum,example:r.example,id:r.id,ignoreFilterName:r.ignoreFilterName,in:r.in,level:r.level,name:r.name,parentTypes:r.parentTypes,pid:r.pid,readOnly:r.readOnly,require:r.require,schema:r.schema,schemaValue:r.schemaValue,show:r.show,txtValue:r.txtValue,type:r.type,validateInstance:r.validateInstance,validateStatus:r.validateStatus,value:r.value}}function ve(r){const d=O.globalTreeTableModelParams+e.data.instance.id;r.multipCode=r.multipartResponseSchema,r.multipCodeDatas=[],r.multipData={};const p=r.responseCodes;p==null||p==null||p.forEach(n=>{if(n.schema==null||n.schema==null)return;let o=[];n.responseParameters!=null&&n.responseParameters.length>0&&(o=o.concat(n.responseParameters)),n.responseTreetableRefParameters!=null&&n.responseTreetableRefParameters.length>0&&n.responseTreetableRefParameters.forEach(l=>{o=o.concat(l.params)});const g=[];o!=null&&o.length>0&&o.forEach(l=>{if(l.pid=="-1"){if(l.children=[],l.schema){const c=l.schemaValue;if(i.checkUndefined(c)&&U.exists(d,c)){let S=U.getByModelName(d,c);S=m.value.analysisDefinitionRefTableModel(e.data.instance.id,S),i.checkUndefined(S)&&i.arrNotEmpty(S.params)&&S.params.forEach(R=>{const y=A(R);y.pid=l.id,l.children.push(y)})}}l.children.length==0&&(l.children=null),g.push(l)}});const f=X(Y({},n),{data:g});r.multipCode||(r.multipData=f),r.multipCodeDatas.push(f)})}function F(){const r=O.globalTreeTableModelParams+e.data.instance.id;if(v.value)return;const d=e.data.instance.tags;i.arrNotEmpty(d)&&(d.forEach(p=>{i.arrNotEmpty(p.childrens)&&p.childrens.forEach(n=>{n.init||m.value.initApiInfoAsync(n);let o=[];n.parameters!=null&&n.parameters.length>0&&(o=o.concat(n.parameters)),n.refTreetableparameters!=null&&n.refTreetableparameters.length>0&&n.refTreetableparameters.forEach(f=>{o=o.concat(f.params)}),o!=null&&o.sort((f,l)=>l.require-f.require);const g=[];i.arrNotEmpty(o)&&o.forEach(f=>{if(f.pid=="-1"){if(f.children=[],f.schema){const l=f.schemaValue;if(i.checkUndefined(l)&&U.exists(r,l)){let c=U.getByModelName(r,l);c=m.value.analysisDefinitionRefTableModel(e.data.instance.id,c),i.checkUndefined(c)&&i.arrNotEmpty(c.params)&&c.params.forEach(S=>{const R=A(S);R.pid=f.id,f.children.push(R)})}}i.arrNotEmpty(f.children)||(f.children=null),g.push(f)}}),n.reqParameters=g,ve(n)})}),P.value=d,v.value=!0)}function ge(){const r=i.json5stringify(x.value.swaggerData),d=document.createElement("a"),p=window.URL.createObjectURL(new Blob([r],{type:"text/plain;charset=utf-8"}));d.href=p,d.download=x.value.name+"_OpenAPI.json",d.click(),window.URL.revokeObjectURL(p)}function I(){const r=e.data.instance.id+"markdownFiles";return Me.getItem(r).then(d=>{const p=e.data.instance.markdownFiles;return i.checkUndefined(d)&&i.arrNotEmpty(p)&&p.forEach(n=>{i.arrNotEmpty(n.children)&&n.children.forEach(o=>{const g=d[o.id];i.strNotBlank(g)&&(o.content=g)})}),{title:e.data.instance.title,description:e.data.instance.title,contact:e.data.instance.contact,version:e.data.instance.version,host:e.data.instance.host,basePath:e.data.instance.basePath,termsOfService:e.data.instance.termsOfService,name:e.data.instance.name,url:e.data.instance.url,location:e.data.instance.location,pathArrs:e.data.instance.pathArrs,tags:P.value,markdownFiles:p}})}function ye(r){const d=document.createElement("a"),p=window.URL.createObjectURL(new Blob([r],{type:"application/msword;charset=utf-8"}));d.href=p,d.download=e.data.instance.name+".doc",d.click(),window.URL.revokeObjectURL(p)}function be(r){const d=document.createElement("a"),p=window.URL.createObjectURL(new Blob([r],{type:"text/plain;charset=utf-8"}));d.href=p,d.download=e.data.instance.name+".md",d.click(),window.URL.revokeObjectURL(p)}function je(){H.show({text:N().message.offline.word}),F(),I().then(r=>{const d=N().lang==="zh"?Xe(r):nt(r);setTimeout(()=>{ye(d),H.destroy()},1e3)})}function xe(){H.show({text:N().message.offline.markdown}),F(),I().then(r=>{(E.value==null||E.value=="")&&(E.value=N().lang==="zh"?We(r):bt(r)),setTimeout(()=>{be(E.value),H.destroy()},1e3)})}function J(r){let d=null;return i.arrNotEmpty(r.children)&&(d=[],r.children.forEach(p=>{d.push({name:p.name,children:J(p),description:p.description,in:p.in,require:p.require,type:p.type,schemaValue:p.schemaValue})})),d}function G(r){let d=null;return i.arrNotEmpty(r.children)&&(d=[],r.children.forEach(p=>{d.push({name:p.name,children:G(p),description:p.description,id:p.id,type:p.type,schemaValue:p.schemaValue})})),d}function me(){const r=[].concat(P.value);return r.forEach(d=>{if(d.description=null,!i.checkUndefined(d.childrens)&&i.arrNotEmpty(d.childrens)){const p=[];d.childrens.forEach(n=>{let o=null;i.arrNotEmpty(n.reqParameters)&&(o=[],n.reqParameters.forEach(c=>{o.push({name:c.name,children:J(c),description:c.description,in:c.in,require:c.require,type:c.type,schemaValue:c.schemaValue})}));let g=null;i.arrNotEmpty(n.responseCodes)&&(g=[],n.responseCodes.forEach(c=>{g.push({code:c.code,description:c.description,schema:c.schema})}));let f=null;i.arrNotEmpty(n.multipCodeDatas)&&(f=[],n.multipCodeDatas.forEach(c=>{let S=null;i.arrNotEmpty(c.responseHeaderParameters)&&(S=[],c.responseHeaderParameters.forEach(y=>{S.push({id:y.id,name:y.name,description:y.description,type:y.type})}));let R=null;i.arrNotEmpty(c.data)&&(R=[],c.data.forEach(y=>{R.push({name:y.name,children:G(y),description:y.description,id:y.id,type:y.type,schemaValue:y.schemaValue})})),f.push({code:c.code,responseHeaderParameters:S,data:R,responseBasicType:c.responseBasicType,responseText:c.responseText,responseValue:c.responseValue})}));let l=null;i.arrNotEmpty(n.responseHeaderParameters)&&(l=[],n.responseHeaderParameters.forEach(c=>{l.push({id:c.id,name:c.name,description:c.description,type:c.type})})),p.push({id:n.id,operationId:n.operationId,deprecated:n.deprecated,summary:n.summary,methodType:n.methodType,showUrl:n.showUrl,consumes:n.consumes,produces:n.produces,author:n.author,description:n.description,requestValue:n.requestValue,reqParameters:o,responseCodes:g,multipartResponseSchema:n.multipartResponseSchema,multipCodeDatas:f,responseHeaderParameters:l,multipData:n.multipData})}),d.childrens=p}}),{instance:{title:e.data.instance.title,description:e.data.instance.title,contact:e.data.instance.contact,version:e.data.instance.version,host:e.data.instance.host,basePath:e.data.instance.basePath,termsOfService:e.data.instance.termsOfService,name:e.data.instance.name,url:e.data.instance.url,location:e.data.instance.location,pathArrs:e.data.instance.pathArrs},hideShow:!0,tags:r}}function Se(r){(r==null||r==null||r=="")&&(r="Knife4j-API Documenation");const d=JSON.stringify(me());return N().lang==="zh"?$e(r,k,d):_e(r,k,d)}function Te(){const r=document.createElement("a"),d=Se(e.data.instance.title),p=window.URL.createObjectURL(new Blob([d],{type:"text/plain;charset=utf-8"}));r.href=p,r.download=e.data.instance.name+".html",r.click(),window.URL.revokeObjectURL(p)}return Ue(()=>{q.value=="DownloadHtml"&&le.value&&setTimeout(()=>{Te(),H.destroy()},1500)}),He(a,()=>{E.value=null}),fe(),(r,d)=>{const p=L("a-row"),n=L("a-icon"),o=L("a-button"),g=L("a-layout-content");return w(),Q(g,{class:"knife4j-body-content"},{default:D(()=>[T(p,{class:"markdown-row"},{default:D(()=>[T(p,{class:"globalparameters"},{default:D(()=>[T(p,{class:"gptips",innerHTML:r.$t("offline.des")},null,8,["innerHTML"])],void 0,!0),_:1}),T(p,{class:"knife4j-download-button"},{default:D(()=>[T(o,{onClick:xe},{default:D(()=>[T(n,{type:"file-markdown"}),z("span",{innerHTML:r.$t("offline.download.markdown")},null,8,Dt)],void 0,!0),_:1}),T(o,{type:"default",onClick:je},{default:D(()=>[T(n,{type:"file-word"}),z("span",{innerHTML:r.$t("offline.download.word")},null,8,qt)],void 0,!0),_:1}),T(o,{type:"default",onClick:ge},{default:D(()=>[T(n,{type:"file-text"}),d[0]||(d[0]=z("span",null,"OpenAPI",-1))],void 0,!0),_:1})],void 0,!0),_:1}),t.data.instance?(w(),Le("div",{key:0,class:"htmledit_views",id:"content_views"+t.data.instance.id},[(w(),Q(Be(q.value),{instance:t.data.instance,tags:P.value},null,8,["instance","tags"]))],8,Nt)):we("",!0)],void 0,!0),_:1})],void 0,!0),_:1})}}},zt=ze(Vt,[["__scopeId","data-v-eabc9216"]]);export{zt as default};
