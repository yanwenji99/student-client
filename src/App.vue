<template>
  <el-container style="height: 100vh; border: 1px solid #eee">
    <el-header style="text-align: center; font-size: 20px; background: #409EFF; color: white">
      学生成绩管理系统
    </el-header>
    <el-container>
      <el-aside width="200px" style="background-color: rgb(238, 241, 246)">
        <el-menu :default-active="activeMenu" class="el-menu-vertical-demo" @select="handleMenuChange">
          <el-sub-menu index="1">
            <template #title>
              <el-icon><User /></el-icon>
              <span>学生信息维护</span>
            </template>
            <el-menu-item index="1-1">新增学生</el-menu-item>
            <el-menu-item index="1-2">修改学生信息</el-menu-item>
            <el-menu-item index="1-3">学生详情查询</el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="2">
            <template #title>
              <el-icon><Book /></el-icon>
              <span>课程信息维护</span>
            </template>
            <el-menu-item index="2-1">新增课程</el-menu-item>
            <el-menu-item index="2-2">修改课程信息</el-menu-item>
            <el-menu-item index="2-3">删除无选课课程</el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="3">
            <template #title>
              <el-icon><Pen /></el-icon>
              <span>成绩管理</span>
            </template>
            <el-menu-item index="3-1">录入学生成绩</el-menu-item>
            <el-menu-item index="3-2">修改学生成绩</el-menu-item>
          </el-sub-menu>

          <el-menu-item index="4">
            <el-icon><DataAnalysis /></el-icon>
            <template #title>成绩统计分析</template>
          </el-menu-item>

          <el-menu-item index="5">
            <el-icon><Rank /></el-icon>
            <template #title>按系成绩排名</template>
          </el-menu-item>
          <el-sub-menu index="6">
            <template #title>
              <el-icon><List /></el-icon>
              <span>基础信息查询</span>
            </template>
            <el-menu-item index="6-1">学生基础信息</el-menu-item>
            <el-menu-item index="6-2">课程基础信息</el-menu-item>
            <el-menu-item index="6-3">选课关联信息</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-aside>

      <el-main>
        <!-- 1.1 新增学生 -->
        <div v-if="activeMenu === '1-1'">
          <el-card title="新增学生信息">
            <el-form :model="addStudentForm" label-width="100px" style="width: 500px" @submit.prevent="addStudent">
              <el-form-item label="学号" required>
                <el-input v-model="addStudentForm.sno" placeholder="如200215126" />
              </el-form-item>
              <el-form-item label="姓名" required>
                <el-input v-model="addStudentForm.sname" placeholder="请输入姓名" />
              </el-form-item>
              <el-form-item label="性别" required>
                <el-select v-model="addStudentForm.ssex">
                  <el-option label="男" value="男" />
                  <el-option label="女" value="女" />
                </el-select>
              </el-form-item>
              <el-form-item label="年龄" required>
                <el-input v-model="addStudentForm.sage" type="number" placeholder="请输入年龄" />
              </el-form-item>
              <el-form-item label="院系" required>
                <el-input v-model="addStudentForm.sdept" placeholder="如CS/MA/IS" />
              </el-form-item>
              <el-form-item label="奖学金">
                <el-select v-model="addStudentForm.scholarship">
                  <el-option label="是" value="是" />
                  <el-option label="否" value="否" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="addStudent">提交</el-button>
                <el-button @click="resetAddStudentForm">重置</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </div>

        <!-- 1.2 修改学生信息 -->
        <div v-if="activeMenu === '1-2'">
          <el-card title="修改学生信息">
            <el-form label-width="100px" style="width: 500px; margin-bottom: 20px">
              <el-form-item label="学号">
                <el-input v-model="editStudentSno" placeholder="输入要修改的学号" />
                <el-button type="primary" @click="getStudentInfo">查询学生</el-button>
              </el-form-item>
            </el-form>

            <el-form v-if="editStudentForm.sno" :model="editStudentForm" label-width="100px" style="width: 500px">
              <el-form-item label="姓名">
                <el-input v-model="editStudentForm.sname" />
              </el-form-item>
              <el-form-item label="性别">
                <el-select v-model="editStudentForm.ssex">
                  <el-option label="男" value="男" />
                  <el-option label="女" value="女" />
                </el-select>
              </el-form-item>
              <el-form-item label="年龄">
                <el-input v-model="editStudentForm.sage" type="number" />
              </el-form-item>
              <el-form-item label="院系">
                <el-input v-model="editStudentForm.sdept" />
              </el-form-item>
              <el-form-item label="奖学金">
                <el-select v-model="editStudentForm.scholarship">
                  <el-option label="是" value="是" />
                  <el-option label="否" value="否" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="editStudent">保存修改</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </div>

        <!-- 1.3 学生详情查询 -->
        <div v-if="activeMenu === '1-3'">
          <el-card title="学生基本信息+选课查询">
            <el-form label-width="100px" style="width: 500px; margin-bottom: 20px">
              <el-form-item label="学号">
                <el-input v-model="detailStudentSno" placeholder="输入学号查询" />
                <el-button type="primary" @click="getStudentDetail">查询</el-button>
              </el-form-item>
            </el-form>

            <el-card v-if="studentDetail.basic" title="基本信息" style="margin-bottom: 20px">
              <el-descriptions :column="2" border>
                <el-descriptions-item label="学号">{{ studentDetail.basic.Sno }}</el-descriptions-item>
                <el-descriptions-item label="姓名">{{ studentDetail.basic.Sname }}</el-descriptions-item>
                <el-descriptions-item label="性别">{{ studentDetail.basic.Ssex }}</el-descriptions-item>
                <el-descriptions-item label="年龄">{{ studentDetail.basic.Sage }}</el-descriptions-item>
                <el-descriptions-item label="院系">{{ studentDetail.basic.Sdept }}</el-descriptions-item>
                <el-descriptions-item label="奖学金">{{ studentDetail.basic.Scholarship }}</el-descriptions-item>
              </el-descriptions>
            </el-card>

            <el-card v-if="studentDetail.courses.length" title="选课信息">
              <el-table :data="studentDetail.courses" border style="width: 100%">
                <el-table-column prop="Cno" label="课程号" />
                <el-table-column prop="Cname" label="课程名" />
                <el-table-column prop="Ccredit" label="学分" />
                <el-table-column prop="Grade" label="成绩" />
              </el-table>
            </el-card>
          </el-card>
        </div>

        <!-- 2.1 新增课程 -->
        <div v-if="activeMenu === '2-1'">
          <el-card title="新增课程信息">
            <el-form :model="addCourseForm" label-width="100px" style="width: 500px">
              <el-form-item label="课程号" required>
                <el-input v-model="addCourseForm.cno" placeholder="如8" />
              </el-form-item>
              <el-form-item label="课程名" required>
                <el-input v-model="addCourseForm.cname" placeholder="如Python编程" />
              </el-form-item>
              <el-form-item label="先行课号">
                <el-input v-model="addCourseForm.cpno" placeholder="无则留空" />
              </el-form-item>
              <el-form-item label="学分" required>
                <el-input v-model="addCourseForm.ccredit" type="number" placeholder="如3" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="addCourse">提交</el-button>
                <el-button @click="resetAddCourseForm">重置</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </div>

        <!-- 2.2 修改课程信息 -->
        <div v-if="activeMenu === '2-2'">
          <el-card title="修改课程信息">
            <el-form label-width="100px" style="width: 500px; margin-bottom: 20px">
              <el-form-item label="课程号">
                <el-input v-model="editCourseCno" placeholder="输入要修改的课程号" />
                <el-button type="primary" @click="getCourseInfo">查询课程</el-button>
              </el-form-item>
            </el-form>

            <el-form v-if="editCourseForm.cno" :model="editCourseForm" label-width="100px" style="width: 500px">
              <el-form-item label="课程名">
                <el-input v-model="editCourseForm.cname" />
              </el-form-item>
              <el-form-item label="先行课号">
                <el-input v-model="editCourseForm.cpno" placeholder="无则留空" />
              </el-form-item>
              <el-form-item label="学分">
                <el-input v-model="editCourseForm.ccredit" type="number" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="editCourse">保存修改</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </div>

        <!-- 2.3 删除无选课课程 -->
        <div v-if="activeMenu === '2-3'">
          <el-card title="课程列表（可删除无选课课程）">
            <el-table :data="courseList" border style="width: 100%" @row-click="handleCourseRowClick">
              <el-table-column prop="Cno" label="课程号" />
              <el-table-column prop="Cname" label="课程名" />
              <el-table-column prop="Cpno" label="先行课号" />
              <el-table-column prop="Ccredit" label="学分" />
              <el-table-column label="操作">
                <template #default="scope">
                  <el-button type="danger" size="small" @click="deleteCourse(scope.row.Cno)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-card>
        </div>

        <!-- 3.1 录入学生成绩 -->
        <div v-if="activeMenu === '3-1'">
          <el-card title="录入学生成绩">
            <el-form :model="addSCForm" label-width="100px" style="width: 500px">
              <el-form-item label="学号" required>
                <el-input v-model="addSCForm.sno" placeholder="如200215121" />
              </el-form-item>
              <el-form-item label="课程号" required>
                <el-input v-model="addSCForm.cno" placeholder="如1" />
              </el-form-item>
              <el-form-item label="成绩" required>
                <el-input v-model="addSCForm.grade" type="number" placeholder="0-100" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="addSC">提交</el-button>
                <el-button @click="resetAddSCForm">重置</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </div>

        <!-- 3.2 修改学生成绩 -->
        <div v-if="activeMenu === '3-2'">
          <el-card title="修改学生成绩">
            <el-form :model="editSCForm" label-width="100px" style="width: 500px">
              <el-form-item label="学号" required>
                <el-input v-model="editSCForm.sno" placeholder="如200215121" />
              </el-form-item>
              <el-form-item label="课程号" required>
                <el-input v-model="editSCForm.cno" placeholder="如1" />
              </el-form-item>
              <el-form-item label="新成绩" required>
                <el-input v-model="editSCForm.grade" type="number" placeholder="0-100" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="editSC">保存修改</el-button>
              </el-form-item>
            </el-form>
            <el-alert v-if="scholarshipMsg" :title="scholarshipMsg" type="success" style="margin-top: 20px" />
          </el-card>
        </div>

        <!-- 4. 成绩统计分析 -->
        <div v-if="activeMenu === '4'">
          <el-card title="系统成绩统计分析">
            <el-descriptions :column="3" border style="margin-bottom: 20px">
              <!-- 平均成绩：先转数字，再判断是否有效 -->
            <el-descriptions-item label="平均成绩">
              {{ gradeStats.avg_grade ? Number(gradeStats.avg_grade).toFixed(2) : '0.00' }}
            </el-descriptions-item>
              <!-- 最高/最低成绩：转数字+默认值 -->
            <el-descriptions-item label="最高成绩">{{ gradeStats.max_grade ? Number(gradeStats.max_grade) : 0 }}</el-descriptions-item>
            <el-descriptions-item label="最低成绩">{{ gradeStats.min_grade ? Number(gradeStats.min_grade) : 0 }}</el-descriptions-item>
              <!-- 优秀率：转数字+默认值 -->
            <el-descriptions-item label="优秀率(≥85分)">
              {{ gradeStats.excellent_rate ? Number(gradeStats.excellent_rate).toFixed(2) + '%' : '0.00%' }}
            </el-descriptions-item>
              <!-- 不及格人数/总记录数：转数字+默认值 -->
            <el-descriptions-item label="不及格人数(<60分)">{{ gradeStats.fail_count ? Number(gradeStats.fail_count) : 0 }}</el-descriptions-item>
            <el-descriptions-item label="总成绩记录数">{{ gradeStats.total_count ? Number(gradeStats.total_count) : 0 }}</el-descriptions-item>
          </el-descriptions>
            <el-button type="primary" @click="getGradeStats">刷新统计数据</el-button>
          </el-card>
        </div>

        <!-- 5. 按系成绩排名 -->
        <div v-if="activeMenu === '5'">
          <el-card title="按系成绩排名">
            <el-form label-width="100px" style="width: 500px; margin-bottom: 20px">
              <el-form-item label="筛选院系">
                <el-select v-model="rankDept" placeholder="全部院系">
                  <el-option label="全部" value="" />
                  <el-option label="CS" value="CS" />
                  <el-option label="MA" value="MA" />
                  <el-option label="IS" value="IS" />
                </el-select>
                <el-button type="primary" @click="getGradeRank">查询排名</el-button>
              </el-form-item>
            </el-form>

            <el-table :data="gradeRankList" border style="width: 100%">
              <el-table-column prop="Sdept" label="院系" />
              <el-table-column prop="dept_rank" label="系内排名" />
              <el-table-column prop="Sno" label="学号" />
              <el-table-column prop="Sname" label="姓名" />
              <el-table-column prop="Cno" label="课程号" />
              <el-table-column prop="Cname" label="课程名" />
              <el-table-column prop="Grade" label="成绩" />
            </el-table>
          </el-card>
        </div>
        <!-- 6.1 学生基础信息 -->
        <div v-if="activeMenu === '6-1'">
          <el-card title="学生基础信息（学号、姓名、所属院系）">
            <el-button type="primary" @click="getStudentBasic" style="margin-bottom: 20px">刷新数据</el-button>
              <el-table :data="studentBasicList" border style="width: 100%" stripe>
                <el-table-column prop="学号" label="学号" align="center" />
                <el-table-column prop="姓名" label="姓名" align="center" />
                <el-table-column prop="所属院系" label="所属院系" align="center" />
              </el-table>
          </el-card>
        </div>
        <!-- 6.2 课程基础信息 -->
        <div v-if="activeMenu === '6-2'">
          <el-card title="课程基础信息（课程名、先导课）">
            <el-button type="primary" @click="getCourseBasic" style="margin-bottom: 20px">刷新数据</el-button>
              <el-table :data="courseBasicList" border style="width: 100%" stripe>
                <el-table-column prop="课程号" label="课程号" align="center" />
                <el-table-column prop="课程名" label="课程名" align="center" />
                <el-table-column prop="先导课名" label="先导课" align="center" />
              </el-table>
          </el-card>
        </div>
        <!-- 6.3 选课关联信息 -->
        <div v-if="activeMenu === '6-3'">
          <el-card title="选课关联信息（学号、学生姓名、课程名）">
            <el-button type="primary" @click="getSCRelation" style="margin-bottom: 20px">刷新数据</el-button>
              <el-table :data="scRelationList" border style="width: 100%" stripe>
                <el-table-column prop="学号" label="学号" align="center" />
                <el-table-column prop="学生姓名" label="学生姓名" align="center" />
                <el-table-column prop="课程名" label="课程名" align="center" />
                <el-table-column prop="成绩" label="成绩" align="center" />
              </el-table>
            </el-card>
          </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { User, Book, Pen, DataAnalysis, Rank, List } from '@element-plus/icons-vue'
import axios from 'axios'

// 全局配置
axios.defaults.baseURL = 'http://localhost:3000/api'

// 菜单状态
const activeMenu = ref('1-1')
const handleMenuChange = (key) => {
  activeMenu.value = key
  // 切换到课程删除页面时自动加载课程列表
  if (key === '2-3') getCourseList()
  // 切换到成绩统计页面时自动加载统计数据
  if (key === '4') getGradeStats()
}

// ===================== 1. 学生信息维护 =====================
// 1.1 新增学生
const addStudentForm = ref({
  sno: '',
  sname: '',
  ssex: '男',
  sage: '',
  sdept: '',
  scholarship: '否'
})
const addStudent = async () => {
  try {
    const res = await axios.post('/student', addStudentForm.value)
    if (res.data.code === 200) {
      ElMessage.success(res.data.msg)
      resetAddStudentForm()
    } else {
      ElMessage.warning(res.data.msg)
    }
  } catch (err) {
    ElMessage.error('新增失败：' + err.message)
  }
}
const resetAddStudentForm = () => {
  addStudentForm.value = {
    sno: '',
    sname: '',
    ssex: '男',
    sage: '',
    sdept: '',
    scholarship: '否'
  }
}

// 1.2 修改学生信息
const editStudentSno = ref('')
const editStudentForm = ref({})
const getStudentInfo = async () => {
  if (!editStudentSno.value) return ElMessage.warning('请输入学号')
  try {
    const res = await axios.get(`/student/detail/${editStudentSno.value}`)
    if (res.data.code === 200) {
      editStudentForm.value = { ...res.data.data.basic }
    } else {
      ElMessage.warning(res.data.msg)
      editStudentForm.value = {}
    }
  } catch (err) {
    ElMessage.error('查询失败：' + err.message)
  }
}
const editStudent = async () => {
  if (!editStudentForm.value.sno) return ElMessage.warning('请先查询学生')
  try {
    const res = await axios.put(`/student/${editStudentForm.value.sno}`, editStudentForm.value)
    if (res.data.code === 200) {
      ElMessage.success(res.data.msg)
      editStudentSno.value = ''
      editStudentForm.value = {}
    } else {
      ElMessage.warning(res.data.msg)
    }
  } catch (err) {
    ElMessage.error('修改失败：' + err.message)
  }
}

// 1.3 学生详情查询
const detailStudentSno = ref('')
const studentDetail = ref({ basic: null, courses: [] })
const getStudentDetail = async () => {
  if (!detailStudentSno.value) return ElMessage.warning('请输入学号')
  try {
    const res = await axios.get(`/student/detail/${detailStudentSno.value}`)
    if (res.data.code === 200) {
      studentDetail.value = res.data.data
    } else {
      ElMessage.warning(res.data.msg)
      studentDetail.value = { basic: null, courses: [] }
    }
  } catch (err) {
    ElMessage.error('查询失败：' + err.message)
  }
}

// ===================== 2. 课程信息维护 =====================
// 2.1 新增课程
const addCourseForm = ref({
  cno: '',
  cname: '',
  cpno: '',
  ccredit: ''
})
const addCourse = async () => {
  try {
    const res = await axios.post('/course', addCourseForm.value)
    if (res.data.code === 200) {
      ElMessage.success(res.data.msg)
      resetAddCourseForm()
    } else {
      ElMessage.warning(res.data.msg)
    }
  } catch (err) {
    ElMessage.error('新增失败：' + err.message)
  }
}
const resetAddCourseForm = () => {
  addCourseForm.value = { cno: '', cname: '', cpno: '', ccredit: '' }
}

// 2.2 修改课程信息
const editCourseCno = ref('')
const editCourseForm = ref({})
const getCourseInfo = async () => {
  if (!editCourseCno.value) return ElMessage.warning('请输入课程号')
  try {
    const res = await axios.get('/courses')
    if (res.data.code === 200) {
      const course = res.data.data.find(item => item.Cno === editCourseCno.value)
      if (course) {
        editCourseForm.value = { ...course }
      } else {
        ElMessage.warning('该课程不存在')
        editCourseForm.value = {}
      }
    }
  } catch (err) {
    ElMessage.error('查询失败：' + err.message)
  }
}
const editCourse = async () => {
  if (!editCourseForm.value.Cno) return ElMessage.warning('请先查询课程')
  try {
    const res = await axios.put(`/course/${editCourseForm.value.Cno}`, {
      cname: editCourseForm.value.Cname,
      cpno: editCourseForm.value.Cpno,
      ccredit: editCourseForm.value.Ccredit
    })
    if (res.data.code === 200) {
      ElMessage.success(res.data.msg)
      editCourseCno.value = ''
      editCourseForm.value = {}
    } else {
      ElMessage.warning(res.data.msg)
    }
  } catch (err) {
    ElMessage.error('修改失败：' + err.message)
  }
}

// 2.3 删除无选课课程
const courseList = ref([])
const getCourseList = async () => {
  try {
    const res = await axios.get('/courses')
    if (res.data.code === 200) {
      courseList.value = res.data.data
    }
  } catch (err) {
    ElMessage.error('获取课程列表失败：' + err.message)
  }
}
const deleteCourse = async (cno) => {
  try {
    await ElMessageBox.confirm('确定要删除该课程吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await axios.delete(`/course/${cno}`)
    if (res.data.code === 200) {
      ElMessage.success(res.data.msg)
      getCourseList() // 刷新列表
    } else {
      ElMessage.warning(res.data.msg)
    }
  } catch (err) {
    if (err !== 'cancel') {
      ElMessage.error('删除失败：' + err.message)
    }
  }
}
const handleCourseRowClick = (row) => {
  editCourseCno.value = row.Cno
  getCourseInfo()
}

// ===================== 3. 成绩管理 =====================
// 3.1 录入成绩
const addSCForm = ref({
  sno: '',
  cno: '',
  grade: ''
})
const addSC = async () => {
  try {
    const res = await axios.post('/sc', addSCForm.value)
    if (res.data.code === 200) {
      ElMessage.success(res.data.msg)
      resetAddSCForm()
    } else {
      ElMessage.warning(res.data.msg)
    }
  } catch (err) {
    ElMessage.error('录入失败：' + err.message)
  }
}
const resetAddSCForm = () => {
  addSCForm.value = { sno: '', cno: '', grade: '' }
}

// 3.2 修改成绩
const editSCForm = ref({
  sno: '',
  cno: '',
  grade: ''
})
const scholarshipMsg = ref('')
const editSC = async () => {
  try {
    const res = await axios.put('/sc', editSCForm.value)
    if (res.data.code === 200) {
      ElMessage.success(res.data.msg)
      scholarshipMsg.value = `该学生奖学金状态：${res.data.data.scholarship}`
      editSCForm.value = { sno: '', cno: '', grade: '' }
      // 3秒后清空提示
      setTimeout(() => { scholarshipMsg.value = '' }, 3000)
    } else {
      ElMessage.warning(res.data.msg)
    }
  } catch (err) {
    ElMessage.error('修改失败：' + err.message)
  }
}

// ===================== 4. 成绩统计分析 =====================
const gradeStats = ref({})
const getGradeStats = async () => {
  try {
    const res = await axios.get('/grade/statistics')
    if (res.data.code === 200) {
      gradeStats.value = res.data.data
    }
  } catch (err) {
    ElMessage.error('统计失败：' + err.message)
  }
}

// ===================== 5. 按系成绩排名 =====================
const rankDept = ref('')
const gradeRankList = ref([])
const getGradeRank = async () => {
  try {
    let url = '/grade/rank'
    // 用查询参数传递院系，而非路径参数
    const params = {}
    if (rankDept.value) params.dept = rankDept.value
    const res = await axios.get(url, { params })
    if (res.data.code === 200) {
      gradeRankList.value = res.data.data
    }
  } catch (err) {
    ElMessage.error('排名查询失败：' + err.message)
  }
}

// ===================== 新增：基础信息查询 =====================
// 6.1 学生基础信息
const studentBasicList = ref([])
const getStudentBasic = async () => {
  try {
    const res = await axios.get('/students/basic')
    if (res.data.code === 200) {
      studentBasicList.value = res.data.data
    }
  } catch (err) {
    ElMessage.error('查询学生基础信息失败：' + err.message)
  }
}

// 6.2 课程基础信息
const courseBasicList = ref([])
const getCourseBasic = async () => {
  try {
    const res = await axios.get('/courses/basic')
    if (res.data.code === 200) {
      courseBasicList.value = res.data.data
    }
  } catch (err) {
    ElMessage.error('查询课程基础信息失败：' + err.message)
  }
}

// 6.3 选课关联信息
const scRelationList = ref([])
const getSCRelation = async () => {
  try {
    const res = await axios.get('/sc/relation')
    if (res.data.code === 200) {
      scRelationList.value = res.data.data
    }
  } catch (err) {
    ElMessage.error('查询选课关联信息失败：' + err.message)
  }
}

// 页面加载时初始化（可选）
onMounted(() => {
  getCourseList()
  getGradeStats()
  // 新增：默认加载基础信息（可选）
  getStudentBasic()
  getCourseBasic()
  getSCRelation()
})

// 页面加载初始化
onMounted(() => {
  getCourseList()
  getGradeStats()
})
</script>

<style scoped>
.el-header {
  line-height: 60px;
}
.el-aside {
  color: #333;
}
</style>