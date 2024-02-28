<template>
  <div style="padding:0 60px;">
    <div style="display: flex;justify-content: space-between;align-items: end; margin-bottom: 10px;">
      <img src="@/assets/vue.svg" style="width: 100px;">
      <a-button type="primary" @click="fileRef.click()">新增</a-button>
    </div>
    <a-table childrenColumnName="null" bordered rowKey="label" style="height: 70vh;" :dataSource="folderList"
      :columns="columns" :pagination="false">
      <template #bodyCell="{ column, record }">
        <template v-if="column.title === '操作'">
          <a-button size="small" type="primary" ghost @click="download(record.label)">下载</a-button>
        </template>
      </template>
    </a-table>
    <input ref="fileRef" @change="submit" style="display: none;" type="file">
  </div>
</template>
<script  setup>
import { ref } from 'vue'
import { Input as AInput, Button as AButton, Table as ATable, Form as AForm, Modal as AModal, } from 'ant-design-vue'
import img from '@/assets/vue.svg'
const formRef = ref()
const fileRef = ref()
const modules = import.meta.glob("./assets/*", { query: 'url' });
const columns = [
  {
    title: '文件名称',
    dataIndex: 'label',
    width: 320
  },
  {
    title: '操作',
    width: 160,
  },
]
const folderList = Object.keys(modules).map(item => ({ label: item.split('/').pop() }))
async function download(name) {
  const a = document.createElement('a')
  a.href = '/src/assets/' + name
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
}
function submit(e) {
  var formData = new FormData();
  formData.append("file", e.target.files[0]);

  var xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      console.log(11111, xhr);
    }
  };
  xhr.open("POST", "/upload");
  xhr.send(formData);

}

</script>