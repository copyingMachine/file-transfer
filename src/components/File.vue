<template>
    <a-form-item-rest>
        <div style="display: inline-block;" @click="showModal = true">
            <slot></slot>
        </div>

        <a-modal v-model:open="showModal" title="选择文件夹" :width="700">
            <div class="">
                <a-breadcrumb class="fs-18">
                    <a-breadcrumb-item href="" @click="navigat(-1)">
                        <home-outlined />
                    </a-breadcrumb-item>
                    <a-breadcrumb-item v-for="(item, index) in currenFolderPath" @click="navigat(index)"
                        :class="{ pointer: index < currenFolderPath.length - 1 }">{{
                            item.label
                        }}</a-breadcrumb-item>
                </a-breadcrumb>
                <!-- <div class="content mt-50 " style="height:50vh">
                <a-space :size="[0, 8]" wrap>
                    <a-tag v-for="(item, index) in currenFolderList" @dblclick="dblclick(item, index)" :key="index">
                        {{ item.label }}
                    </a-tag>
                </a-space>
            </div> -->
                <div class="py-10 flex jc-between">
                    <a-space class="color-primary flex">
                        <div class="iconfont icon-setting pointer fs-20" :class="{ 'color-gray': !currenFolderPath.length }"
                            style="transform: rotate(90deg);" @click="back">
                        </div>
                        <div class="iconfont icon-setting pointer fs-20"
                            :class="{ 'color-gray': !history.length || currentHistory === history.length - 1 }"
                            style="transform: rotate(-90deg);" @click="forward"></div>
                    </a-space>
                    <a-space>
                        <a-button type="primary" @click="update()">新增</a-button>
                        <a-button type="primary" @click="update(selectedRows)">编辑</a-button>
                        <a-button type="primary" danger @click="delRow">删除</a-button>
                    </a-space>
                </div>
                <D-table childrenColumnName="null" hideBackground rowKey="label" style="height: 50vh;"
                    :dataSource="currenFolderList" :selectedRows="selectedRows" defaultExpandAllRows expandRowByClick
                    :columns="columns" :pagination="false">
                    <template #bodyCell="{ column, record }">
                        <template v-if="column.dataIndex === 'label'">
                            <div @dblclick="dblclick(record)" class="flex ai-center pointer">
                                <svg-icon style="flex-shrink: 0;" name="文件夹" height="15px" width="15px"></svg-icon>
                                <span style="margin-left: 6px;">
                                    {{ record.label }}
                                </span>
                            </div>
                        </template>
                    </template>
                </D-table>
                <!-- 添加或修改菜单对话框 -->
                <a-modal v-model:open="showForm" :title="title" @ok="saveData" @cancel="formRef.clearValidate()">
                    <a-form ref="formRef" :model="ruleForm" :label-col="{ span: 6 }" :wrapper-col="{ span: 16 }">
                        <a-form-item label="文件夹名称" name="label" required>
                            <a-input v-model:value="ruleForm.label" placeholder="请输入" />
                        </a-form-item>

                    </a-form>
                </a-modal>
            </div>
        </a-modal>
    </a-form-item-rest>
</template>
<script  setup>
import { HomeOutlined, } from '@ant-design/icons-vue';
import { get, del, save, validatRow } from '@/utils'

const showModal = ref(false)
const showForm = ref(false)
const title = ref()
const formRef = ref()
const selectedRows = ref({})
const ruleForm = ref({})
const history = ref([])
const currentHistory = ref(-1)
const columns = [

    {
        title: '名称',
        dataIndex: 'label',
        width: 320
    },
    {
        title: '类型',
        customRender: ({ text }) => text ? '文件' : '文件夹',
        width: 100,
        dataIndex: 'type',
    },
    {
        title: '修改时间',
        width: 160,
        dataIndex: 'realName',
    },


]
const folderList = [{ label: 'a', children: [{ label: 'a1', children: [{ label: 'a11' }] }] },
{ label: 'b', children: [{ label: 'b1', children: [{ label: 'b11' }] }] }
]
const currenFolderList = ref(folderList)
const currenFolderPath = ref([])
function navigat(index) {
    history.value = []
    currenFolderPath.value.length = index + 1
    currenFolderList.value = currenFolderPath.value[index]?.children || folderList

}
function dblclick(item) {
    history.value = []
    currenFolderList.value = item.children
    currenFolderPath.value.push(item)

}
function back() {
    if (!currenFolderPath.value.length) return
    history.value.push(currenFolderPath.value.pop())
    currenFolderList.value = currenFolderPath.value[currenFolderPath.value.length - 1]?.children || folderList
}
function forward() {
    if (!history.value.length || currentHistory.value === history.value.length - 1) return
    const current = history.value[++currentHistory.value]
    currenFolderPath.value.push(current)
    currenFolderList.value = current.children
}
async function getList() {
    // const res = await get('quarters/list', queryParams)
    // res.success && ((tableData.value = res.data), (total.value = res.total))
    // showForm.value = false
}
async function update(row) {
    title.value = row ? '编辑' : '新增'
    if (row) {
        if (!validatRow(row)) return
        ruleForm.value = Object.assign({}, row)
    } else {
        ruleForm.value = {}
    }
    showForm.value = true
}
function delRow() {
    if (!validatRow(selectedRows.value)) return
    del('quarters/remove', { id: selectedRows.value.id }, getList)
}
async function saveData() {
    try {
        await formRef.value.validate()
    } catch {
        return
    }
    const url = ruleForm.value.id ? 'quarters/update' : 'quarters/save'
    save(url, ruleForm.value, getList)
}
</script>
<style lang="less" scoped>
.content {


    overflow: auto;
    .border;
    padding: 20px;
}

.border {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 0 10px;
}
</style>