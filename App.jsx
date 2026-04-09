import { useEffect, useState } from "react";
import "./App.css";
import logoMark from "./assets/react.svg";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [adminForm, setAdminForm] = useState({
    email: "",
    password: "",
  });
  const [adminError, setAdminError] = useState("");
  const [activeEmployeeIds, setActiveEmployeeIds] = useState([]);
  const [currentEmployeeId, setCurrentEmployeeId] = useState("");
  const [employeeForm, setEmployeeForm] = useState({
    employeeId: "",
    email: "",
    password: "",
  });
  const [employeeError, setEmployeeError] = useState("");
  const defaultEmployees = [
    {
      employeeId: "EM001",
      name: "Thirumal reddy",
      email: "thirumal@ems.in",
      status: "Probation",
      skills: ["React", "Node.js", "UI"],
      active: true,
      assignmentStatus: "Available",
      password: "Thiru1234",
      lastLoginAt: null,
      lastLogoutAt: null,
      activeStartAt: null,
      activeProjectId: "",
      totalMinutes: 0,
    },
    {
      employeeId: "EM002",
      name: "Anil Kumar",
      email: "anil@ems.in",
      status: "Completed",
      skills: ["Python", "ML", "Data"],
      active: true,
      assignmentStatus: "Available",
      password: "Anil5678",
      lastLoginAt: null,
      lastLogoutAt: null,
      activeStartAt: null,
      activeProjectId: "",
      totalMinutes: 0,
    },
    {
      employeeId: "EM003",
      name: "Sai kumar ",
      email: "saikumar@ems.in",
      status: "Probation",
      skills: ["DevOps", "AWS"],
      active: true,
      assignmentStatus: "Available",
      password: "Delta9",
      lastLoginAt: null,
      lastLogoutAt: null,
      activeStartAt: null,
      activeProjectId: "",
      totalMinutes: 0,
    },
    {
      employeeId: "EM004",
      name: "Sriya Reddy",
      email: "sriya@ems.in",
      status: "Completed",
      skills: ["QA", "Automation"],
      active: true,
      assignmentStatus: "Available",
      password: "Orion7",
      lastLoginAt: null,
      lastLogoutAt: null,
      activeStartAt: null,
      activeProjectId: "",
      totalMinutes: 0,
    },
  ];
  const [employees, setEmployees] = useState(defaultEmployees);
  const [loadingEmployees, setLoadingEmployees] = useState(false);
  const [employeeApiError, setEmployeeApiError] = useState("");
  const [createEmployeeForm, setCreateEmployeeForm] = useState({
    employeeId: "",
    name: "",
    email: "",
    status: "Probation",
    skills: "",
    password: "",
    active: true,
  });
  const [createEmployeeError, setCreateEmployeeError] = useState("");
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);
  const [csvMessage, setCsvMessage] = useState("");
  const [csvError, setCsvError] = useState("");
  const [employeeProjectSelections, setEmployeeProjectSelections] = useState({});
  const [applications, setApplications] = useState([]);
  const [workLogs, setWorkLogs] = useState([]);
  const [dailyWorkLogs, setDailyWorkLogs] = useState([]);
  const [dailyWorkForm, setDailyWorkForm] = useState({});
  const [nowTick, setNowTick] = useState(Date.now());
  const [techLeadAuthed, setTechLeadAuthed] = useState(false);
  const [techLeadProfile, setTechLeadProfile] = useState(null);
  const [techLeadForm, setTechLeadForm] = useState({
    email: "",
    password: "",
  });
  const [techLeadError, setTechLeadError] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const [reportForm, setReportForm] = useState({
    project: "",
    status: "",
    notes: "",
  });
  const [reportError, setReportError] = useState("");
  const [reports, setReports] = useState([]);
  const techLeadAccounts = [
    { email: "Thirumal@ems.in", password: "Thiru1234", name: "Thirumal Reddy" },
    { email: "Sathya@ems.in", password: "Sathya1234", name: "Sathya P" },
  ];
  const [techLeads, setTechLeads] = useState([
    { id: "tl-1", name: "Thirumal Reddy", email: "Thirumal@ems.in", squad: "Atlas" },
    {
      id: "tl-2",
      name: "Sathya P",
      email: "Sathya@ems.in",
      squad: "Nova",
    },
  ]);
  const [techLeadAdminForm, setTechLeadAdminForm] = useState({
    name: "",
    email: "",
    squad: "",
  });
  const [techLeadAdminError, setTechLeadAdminError] = useState("");
  const [projects, setProjects] = useState([
    {
      id: "p1",
      name: "WordPress Project",
      description: "Data layer modernization with 6-week timeline.",
      owner: "Nisha",
      phase: "Build",
      requiredSkills: ["WordPress", "PHP"],
      teamSize: 5,
      deadline: "2026-05-15",
      status: "In Progress",
      assignedLeadId: "tl-1",
      assignedEmployeeIds: ["EM003"],
    },
    {
      id: "p2",
      name: "Think Sentinel",
      description: "Realtime analytics for enterprise customers.",
      owner: "Aishwarya",
      phase: "Launch",
      requiredSkills: ["Python", "React"],
      teamSize: 4,
      deadline: "2026-06-10",
      status: "Open",
      assignedLeadId: "tl-2",
      assignedEmployeeIds: ["EM001", "EM002"],
    },
    {
      id: "p3",
      name: "App-Building",
      description: "New mobile experience for the field team.",
      owner: "Homna",
      phase: "Design",
      requiredSkills: ["React Native", "UI"],
      teamSize: 6,
      deadline: "2026-07-01",
      status: "Open",
      assignedLeadId: "",
      assignedEmployeeIds: [],
    },
  ]);
  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    owner: "",
    phase: "",
  });
  const [projectError, setProjectError] = useState("");
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [techLeadProjectForm, setTechLeadProjectForm] = useState({
    name: "",
    description: "",
    requiredSkills: "",
    teamSize: "",
    deadline: "",
    status: "Open",
  });
  const [techLeadProjectError, setTechLeadProjectError] = useState("");
  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";
  const employeesEndpoint = `${API_BASE}/api/employees`;

  const requestJson = async (url, options = {}) => {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });
    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || "Request failed");
    }
    return response.json();
  };

  const syncEmployeesFromServer = async () => {
    setLoadingEmployees(true);
    setEmployeeApiError("");
    try {
      const data = await requestJson(employeesEndpoint);
      if (Array.isArray(data) && data.length > 0) {
        setEmployees(data);
      } else if (Array.isArray(data) && data.length === 0) {
        await Promise.all(
          defaultEmployees.map((emp) =>
            fetch(employeesEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(emp),
            }),
          ),
        );
        setEmployees(defaultEmployees);
      }
    } catch (error) {
      setEmployeeApiError("Unable to load employees from the server.");
    } finally {
      setLoadingEmployees(false);
    }
  };

  const updateEmployeeOnServer = async (employeeId, payload) =>
    requestJson(`${employeesEndpoint}/${employeeId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });

  const deleteEmployeeOnServer = async (employeeId) =>
    requestJson(`${employeesEndpoint}/${employeeId}`, { method: "DELETE" });

  const handleAdminChange = (event) => {
    const { name, value } = event.target;
    setAdminForm((prev) => ({ ...prev, [name]: value }));
    setAdminError("");
  };

  const handleAdminSubmit = (event) => {
    event.preventDefault();
    const isValid =
      adminForm.email === "admin@gmail.com" && adminForm.password === "admin";
    if (isValid) {
      setAdminAuthed(true);
      setAdminError("");
      return;
    }

    setAdminError("Invalid credentials. Try admin@gmail.com / admin.");
  };

  const handleAdminLogout = () => {
    setAdminAuthed(false);
    setAdminForm({ email: "", password: "" });
    setAdminError("");
  };

  const handleEmployeeChange = (event) => {
    const { name, value } = event.target;
    setEmployeeForm((prev) => ({ ...prev, [name]: value }));
    setEmployeeError("");
  };

  const handleEmployeeSubmit = async (event) => {
    event.preventDefault();
    const loginAt = new Date().toISOString();
    const existing = employees.find(
      (emp) =>
        emp.employeeId === employeeForm.employeeId ||
        emp.email === employeeForm.email,
    );

    if (existing) {
      if (!existing.active) {
        setEmployeeError("This employee account is deactivated.");
        return;
      }
      const updatedEmployee = {
        ...existing,
        email: employeeForm.email || existing.email,
        password: employeeForm.password || existing.password,
        lastLoginAt: loginAt,
      };
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.employeeId === existing.employeeId ? updatedEmployee : emp,
        ),
      );
      setActiveEmployeeIds((prev) =>
        prev.includes(existing.employeeId)
          ? prev
          : [...prev, existing.employeeId],
      );
      setCurrentEmployeeId(existing.employeeId);
      setEmployeeError("");
      try {
        await updateEmployeeOnServer(existing.employeeId, updatedEmployee);
      } catch (error) {
        setEmployeeError("Logged in, but failed to sync with the server.");
      }
      return;
    }

    const newEmployeeId = employeeForm.employeeId || `emp-${Date.now()}`;
    const newEmployee = {
      employeeId: newEmployeeId,
      name: "New Employee",
      email: employeeForm.email || `${newEmployeeId}@ems.in`,
      status: "Probation",
      skills: [],
      active: true,
      assignmentStatus: "Available",
      password: employeeForm.password || "temp1234",
      lastLoginAt: loginAt,
      lastLogoutAt: null,
      activeStartAt: null,
      activeProjectId: "",
      totalMinutes: 0,
    };
    setEmployees((prev) => [...prev, newEmployee]);
    setActiveEmployeeIds((prev) =>
      prev.includes(newEmployeeId) ? prev : [...prev, newEmployeeId],
    );
    setCurrentEmployeeId(newEmployeeId);
    setEmployeeError("");
    try {
      await requestJson(employeesEndpoint, {
        method: "POST",
        body: JSON.stringify(newEmployee),
      });
    } catch (error) {
      setEmployeeError("Created locally, but failed to save on the server.");
    }
  };

  const handleEmployeeLogout = async (employeeId) => {
    const emp = getEmployeeById(employeeId);
    if (emp) {
      const logoutAt = new Date().toISOString();
      const loginAt = emp.lastLoginAt
        ? new Date(emp.lastLoginAt).getTime()
        : null;
      const logoutMs = new Date(logoutAt).getTime();
      const sessionMinutes =
        loginAt && logoutMs > loginAt
          ? Math.round((logoutMs - loginAt) / 60000)
          : 0;

      const updatedEmployee = {
        ...emp,
        lastLogoutAt: logoutAt,
        totalMinutes: (emp.totalMinutes || 0) + sessionMinutes,
        activeStartAt: null,
        activeProjectId: "",
      };
      setEmployees((prev) =>
        prev.map((item) =>
          item.employeeId === employeeId
            ? updatedEmployee
            : item,
        ),
      );
      try {
        await updateEmployeeOnServer(employeeId, updatedEmployee);
      } catch (error) {
        setEmployeeError("Logged out, but failed to sync with the server.");
      }
    }

    setActiveEmployeeIds((prev) => prev.filter((id) => id !== employeeId));
    setEmployeeForm({ employeeId: "", email: "", password: "" });
    setEmployeeError("");
    setCurrentEmployeeId((prev) => (prev === employeeId ? "" : prev));
  };

  const employeeAccessGranted = adminAuthed || activeEmployeeIds.length > 0;

  useEffect(() => {
    const interval = setInterval(() => {
      setNowTick(Date.now());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    syncEmployeesFromServer();
  }, []);

  const handleTechLeadChange = (event) => {
    const { name, value } = event.target;
    setTechLeadForm((prev) => ({ ...prev, [name]: value }));
    setTechLeadError("");
  };

  const handleTechLeadSubmit = (event) => {
    event.preventDefault();
    const match = techLeadAccounts.find(
      (lead) =>
        lead.email === techLeadForm.email &&
        lead.password === techLeadForm.password,
    );
    if (match) {
      setTechLeadAuthed(true);
      setTechLeadProfile(match);
      setTechLeadError("");
      return;
    }
    setTechLeadError(
      "Invalid credentials. Use Thirumal@ems.in or Sathya@ems.in.",
    );
  };

  const handleTechLeadLogout = () => {
    setTechLeadAuthed(false);
    setTechLeadProfile(null);
    setTechLeadForm({ email: "", password: "" });
    setTechLeadError("");
  };

  const handleReportChange = (event) => {
    const { name, value } = event.target;
    setReportForm((prev) => ({ ...prev, [name]: value }));
    setReportError("");
  };

  const handleReportSubmit = (event) => {
    event.preventDefault();
    const { project, status, notes } = reportForm;
    if (!project || !status || !notes) {
      setReportError("All report fields are required.");
      return;
    }
    const newReport = {
      id: `r-${Date.now()}`,
      project,
      status,
      notes,
      createdAt: new Date().toISOString(),
      replyStatus: "new",
    };
    setReports((prev) => [newReport, ...prev]);
    setReportForm({ project: "", status: "", notes: "" });
    setReportError("");
    setReportOpen(false);
  };

  const handleCreateEmployeeChange = (event) => {
    const { name, value } = event.target;
    setCreateEmployeeForm((prev) => ({ ...prev, [name]: value }));
    setCreateEmployeeError("");
  };

  const parseSkills = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const validateEmployeeCreate = () => {
    const { employeeId, name, email, status, password } = createEmployeeForm;
    if (!employeeId || !name || !email || !status) {
      return "All fields are required.";
    }
    if (!editingEmployeeId && !password) {
      return "Password is required for new employees.";
    }
    if (password) {
      const hasLetter = /[A-Za-z]/.test(password);
      const hasDigit = /\d/.test(password);
      if (!hasLetter || !hasDigit) {
        return "Password must include letters and digits.";
      }
    }
    if (
      employees.some(
        (emp) =>
          emp.employeeId === employeeId &&
          (!editingEmployeeId || emp.employeeId !== editingEmployeeId),
      )
    ) {
      return "Employee ID already exists.";
    }
    if (
      employees.some(
        (emp) =>
          emp.email === email &&
          (!editingEmployeeId || emp.employeeId !== editingEmployeeId),
      )
    ) {
      return "Email already exists.";
    }
    return "";
  };

  const handleCreateEmployeeSubmit = async (event) => {
    event.preventDefault();
    const error = validateEmployeeCreate();
    if (error) {
      setCreateEmployeeError(error);
      return;
    }
    if (editingEmployeeId) {
      const baseEmployee =
        employees.find((emp) => emp.employeeId === editingEmployeeId) || {};
      const updatedEmployee = {
        ...baseEmployee,
        employeeId: createEmployeeForm.employeeId,
        name: createEmployeeForm.name,
        email: createEmployeeForm.email,
        status: createEmployeeForm.status,
        skills: parseSkills(createEmployeeForm.skills),
        password: createEmployeeForm.password || "temp1234",
        active: Boolean(createEmployeeForm.active),
      };
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.employeeId === editingEmployeeId ? updatedEmployee : emp,
        ),
      );
      try {
        await updateEmployeeOnServer(editingEmployeeId, updatedEmployee);
      } catch (error) {
        setCreateEmployeeError("Failed to update employee on the server.");
        return;
      }
    } else {
      const newEmployee = {
        employeeId: createEmployeeForm.employeeId,
        name: createEmployeeForm.name,
        email: createEmployeeForm.email,
        status: createEmployeeForm.status,
        skills: parseSkills(createEmployeeForm.skills),
        active: Boolean(createEmployeeForm.active),
        assignmentStatus: "Available",
        password: createEmployeeForm.password,
        lastLoginAt: null,
        lastLogoutAt: null,
        activeStartAt: null,
        activeProjectId: "",
        totalMinutes: 0,
      };
      try {
        const saved = await requestJson(employeesEndpoint, {
          method: "POST",
          body: JSON.stringify(newEmployee),
        });
        setEmployees((prev) => [...prev, saved]);
      } catch (error) {
        setCreateEmployeeError("Failed to save employee on the server.");
        return;
      }
    }
    setCreateEmployeeForm({
      employeeId: "",
      name: "",
      email: "",
      status: "Probation",
      skills: "",
      password: "",
      active: true,
    });
    setEditingEmployeeId(null);
    setCreateEmployeeError("");
  };

  const handleEmployeeEdit = (employee) => {
    setEditingEmployeeId(employee.employeeId);
    setCreateEmployeeForm({
      employeeId: employee.employeeId,
      name: employee.name || "",
      email: employee.email || "",
      status: employee.status || "Probation",
      skills: (employee.skills || []).join(", "),
      password: "",
      active: Boolean(employee.active),
    });
    setCreateEmployeeError("");
  };

  const handleEmployeeToggleActive = async (employeeId) => {
    const target = getEmployeeById(employeeId);
    if (!target) return;
    const updatedEmployee = {
      ...target,
      active: !target.active,
      activeStartAt: null,
    };
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.employeeId === employeeId ? updatedEmployee : emp,
      ),
    );
    setActiveEmployeeIds((prev) => prev.filter((id) => id !== employeeId));
    try {
      await updateEmployeeOnServer(employeeId, updatedEmployee);
    } catch (error) {
      setEmployeeError("Failed to update employee status on the server.");
    }
  };

  const handleEmployeeDelete = async (employeeId) => {
    setEmployees((prev) => prev.filter((emp) => emp.employeeId !== employeeId));
    setActiveEmployeeIds((prev) => prev.filter((id) => id !== employeeId));
    setApplications((prev) =>
      prev.filter((item) => item.employeeId !== employeeId),
    );
    setWorkLogs((prev) => prev.filter((log) => log.employeeId !== employeeId));
    setProjects((prev) =>
      prev.map((project) => ({
        ...project,
        assignedEmployeeIds: project.assignedEmployeeIds.filter(
          (id) => id !== employeeId,
        ),
      })),
    );
    if (editingEmployeeId === employeeId) {
      setEditingEmployeeId(null);
      setCreateEmployeeForm({
        employeeId: "",
        name: "",
        email: "",
        status: "Probation",
        skills: "",
        password: "",
        active: true,
      });
      setCreateEmployeeError("");
    }
    try {
      await deleteEmployeeOnServer(employeeId);
    } catch (error) {
      setEmployeeError("Failed to delete employee on the server.");
    }
  };

  const handleEmployeeCsvUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const text = String(reader.result || "");
      const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      if (!lines.length) {
        setCsvError("CSV is empty.");
        setCsvMessage("");
        return;
      }
      const header = lines[0].toLowerCase();
      const startIndex =
        header.includes("id") && header.includes("email") ? 1 : 0;
      const newEmployees = [];
      lines.slice(startIndex).forEach((line) => {
        const [id, name, email, status, skills] = line
          .split(",")
          .map((item) => item.trim());
        if (!id || !name || !email) return;
        if (employees.some((emp) => emp.employeeId === id || emp.email === email))
          return;
        newEmployees.push({
          employeeId: id,
          name,
          email,
          status: status || "Probation",
          skills: parseSkills(skills || ""),
          active: true,
          assignmentStatus: "Available",
          password: "temp1234",
          lastLoginAt: null,
          lastLogoutAt: null,
          activeStartAt: null,
          activeProjectId: "",
          totalMinutes: 0,
        });
      });
      if (!newEmployees.length) {
        setCsvError("No new employees were added (duplicates or invalid rows).");
        setCsvMessage("");
        return;
      }
      setEmployees((prev) => [...prev, ...newEmployees]);
      try {
        await Promise.all(
          newEmployees.map((emp) =>
            requestJson(employeesEndpoint, {
              method: "POST",
              body: JSON.stringify(emp),
            }),
          ),
        );
        setCsvMessage(`${newEmployees.length} employees imported.`);
        setCsvError("");
      } catch (error) {
        setCsvError("Imported locally, but failed to sync some records.");
        setCsvMessage("");
      }
    };
    reader.onerror = () => {
      setCsvError("Unable to read the CSV file.");
      setCsvMessage("");
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleTechLeadAdminChange = (event) => {
    const { name, value } = event.target;
    setTechLeadAdminForm((prev) => ({ ...prev, [name]: value }));
    setTechLeadAdminError("");
  };

  const handleTechLeadAdminSubmit = (event) => {
    event.preventDefault();
    const { name, email, squad } = techLeadAdminForm;
    if (!name || !email || !squad) {
      setTechLeadAdminError("All fields are required.");
      return;
    }
    setTechLeads((prev) => [
      ...prev,
      {
        id: `tl-${Date.now()}`,
        name,
        email,
        squad,
      },
    ]);
    setTechLeadAdminForm({ name: "", email: "", squad: "" });
  };

  const formatTimestamp = (value) => {
    if (!value) return "--";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "--" : date.toLocaleString();
  };

  const formatHours = (minutes) => {
    if (!minutes) return "0h";
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs}h ${mins}m`;
  };

  const getEmployeeById = (employeeId) =>
    employees.find((emp) => emp.employeeId === employeeId);

  const getProjectById = (projectId) =>
    projects.find((project) => project.id === projectId);

  const getTechLeadById = (leadId) =>
    techLeads.find((lead) => lead.id === leadId);

  const getSkillMatch = (project, employee) => {
    const required = project?.requiredSkills || [];
    const empSkills = employee?.skills || [];
    if (!required.length) {
      return { matchPercent: 100, missingSkills: [] };
    }
    const matches = required.filter((skill) =>
      empSkills.some(
        (empSkill) => empSkill.toLowerCase() === skill.toLowerCase(),
      ),
    );
    const missing = required.filter(
      (skill) =>
        !empSkills.some(
          (empSkill) => empSkill.toLowerCase() === skill.toLowerCase(),
        ),
    );
    const matchPercent = Math.round((matches.length / required.length) * 100);
    return { matchPercent, missingSkills: missing };
  };

  const getActiveSessionMinutes = (employeeId) => {
    const emp = getEmployeeById(employeeId);
    if (!emp?.activeStartAt) return 0;
    const startMs = new Date(emp.activeStartAt).getTime();
    const nowMs = nowTick;
    if (!startMs || nowMs <= startMs) return 0;
    return Math.round((nowMs - startMs) / 60000);
  };

  const handleStartWork = (employeeId) => {
    const startAt = new Date().toISOString();
    const selectedProjectId = employeeProjectSelections[employeeId] || "";
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.employeeId === employeeId
          ? {
              ...emp,
              activeStartAt: startAt,
              activeProjectId: selectedProjectId || emp.activeProjectId || "",
            }
          : emp,
      ),
    );
  };

  const handleStopWork = (employeeId) => {
    const emp = getEmployeeById(employeeId);
    if (!emp?.activeStartAt) return;
    const stopAt = new Date().toISOString();
    const startMs = new Date(emp.activeStartAt).getTime();
    const stopMs = new Date(stopAt).getTime();
    const sessionMinutes =
      startMs && stopMs > startMs ? Math.round((stopMs - startMs) / 60000) : 0;
    const projectId = emp.activeProjectId || "";

    setEmployees((prev) =>
      prev.map((item) =>
        item.employeeId === employeeId
          ? {
              ...item,
              activeStartAt: null,
              lastLogoutAt: stopAt,
              activeProjectId: "",
              totalMinutes: (item.totalMinutes || 0) + sessionMinutes,
            }
          : item,
      ),
    );

    if (sessionMinutes > 0) {
      setWorkLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          employeeId,
          projectId,
          minutes: sessionMinutes,
          startedAt: emp.activeStartAt,
          endedAt: stopAt,
        },
        ...prev,
      ]);
    }
  };

  const handleProjectChange = (event) => {
    const { name, value } = event.target;
    setProjectForm((prev) => ({ ...prev, [name]: value }));
    setProjectError("");
  };

  const resetProjectForm = () => {
    setProjectForm({ name: "", description: "", owner: "", phase: "" });
    setEditingProjectId(null);
    setProjectError("");
  };

  const handleProjectSubmit = (event) => {
    event.preventDefault();
    const { name, description, owner, phase } = projectForm;
    if (!name || !description || !owner || !phase) {
      setProjectError("All project fields are required.");
      return;
    }

    if (editingProjectId) {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === editingProjectId
            ? { ...project, name, description, owner, phase }
            : project,
        ),
      );
      resetProjectForm();
      return;
    }

    const newProject = {
      id: `p-${Date.now()}`,
      name,
      description,
      owner,
      phase,
      requiredSkills: [],
      teamSize: "",
      deadline: "",
      status: "Open",
      assignedLeadId: "",
      assignedEmployeeIds: [],
    };
    setProjects((prev) => [newProject, ...prev]);
    resetProjectForm();
  };

  const handleProjectEdit = (project) => {
    setEditingProjectId(project.id);
    setProjectForm({
      name: project.name,
      description: project.description,
      owner: project.owner,
      phase: project.phase,
    });
  };

  const handleProjectDelete = (projectId) => {
    setProjects((prev) => prev.filter((project) => project.id !== projectId));
    if (editingProjectId === projectId) {
      resetProjectForm();
    }
  };

  const handleProjectLeadAssign = (projectId, leadId) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, assignedLeadId: leadId }
          : project,
      ),
    );
  };

  const handleEmployeeProjectSelect = (employeeId, projectId) => {
    setEmployeeProjectSelections((prev) => ({
      ...prev,
      [employeeId]: projectId,
    }));
  };

  const handleEmployeeApplyProject = (employeeId) => {
    const projectId = employeeProjectSelections[employeeId];
    if (!projectId) {
      setEmployeeError("Select a project before applying.");
      return;
    }
    const exists = applications.some(
      (item) => item.employeeId === employeeId && item.projectId === projectId,
    );
    if (exists) return;
    const employee = getEmployeeById(employeeId);
    const project = getProjectById(projectId);
    const { matchPercent, missingSkills } = getSkillMatch(project, employee);
    setApplications((prev) => [
      {
        id: `app-${Date.now()}`,
        employeeId,
        projectId,
        status: "Applied",
        matchPercent,
        missingSkills,
        appliedAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setEmployeeError("");
  };

  const handleDailyWorkChange = (employeeId, field, value) => {
    setDailyWorkForm((prev) => ({
      ...prev,
      [employeeId]: {
        ...prev[employeeId],
        [field]: value,
      },
    }));
  };

  const handleDailyWorkSubmit = (employeeId) => {
    const entry = dailyWorkForm[employeeId] || {};
    if (!entry.date || !entry.hours) {
      setEmployeeError("Add date and hours for daily work log.");
      return;
    }
    const projectId =
      employeeProjectSelections[employeeId] ||
      getEmployeeById(employeeId)?.activeProjectId ||
      "";
    setDailyWorkLogs((prev) => [
      {
        id: `daily-${Date.now()}`,
        employeeId,
        projectId,
        date: entry.date,
        hours: Number(entry.hours),
      },
      ...prev,
    ]);
    setDailyWorkForm((prev) => ({
      ...prev,
      [employeeId]: { date: "", hours: "" },
    }));
    setEmployeeError("");
  };

  const handleTechLeadProjectChange = (event) => {
    const { name, value } = event.target;
    setTechLeadProjectForm((prev) => ({ ...prev, [name]: value }));
    setTechLeadProjectError("");
  };

  const handleTechLeadProjectSubmit = (event) => {
    event.preventDefault();
    const { name, description, requiredSkills, teamSize, deadline, status } =
      techLeadProjectForm;
    if (!name || !description || !requiredSkills || !teamSize || !deadline) {
      setTechLeadProjectError("All project fields are required.");
      return;
    }
    const currentLead = techLeads.find(
      (lead) => lead.email === techLeadProfile?.email,
    );
    if (!currentLead) {
      setTechLeadProjectError("Assign a tech lead account before creating.");
      return;
    }
    const newProject = {
      id: `p-${Date.now()}`,
      name,
      description,
      owner: currentLead.name,
      phase: "Build",
      requiredSkills: parseSkills(requiredSkills),
      teamSize: Number(teamSize),
      deadline,
      status,
      assignedLeadId: currentLead.id,
      assignedEmployeeIds: [],
    };
    setProjects((prev) => [newProject, ...prev]);
    setTechLeadProjectForm({
      name: "",
      description: "",
      requiredSkills: "",
      teamSize: "",
      deadline: "",
      status: "Open",
    });
  };

  const handleApplicationDecision = (applicationId, decision) => {
    const application = applications.find((app) => app.id === applicationId);
    if (!application) return;
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, status: decision } : app,
      ),
    );
    if (decision === "Accepted") {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === application.projectId
            ? {
                ...project,
                assignedEmployeeIds: project.assignedEmployeeIds.includes(
                  application.employeeId,
                )
                  ? project.assignedEmployeeIds
                  : [...project.assignedEmployeeIds, application.employeeId],
              }
            : project,
        ),
      );
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.employeeId === application.employeeId
            ? { ...emp, assignmentStatus: "Assigned" }
            : emp,
        ),
      );
    }
  };

    const currentLead = techLeads.find(
    (lead) => lead.email === techLeadProfile?.email,
  );

  const assignedEmployeeCount = employees.filter(
    (emp) => emp.assignmentStatus === "Assigned" || emp.activeProjectId,
  ).length;
  const deliveryHealth = Math.round(
    (assignedEmployeeCount / Math.max(employees.length, 1)) * 100,
  );
  const employeesPerProject = projects.length
    ? Math.round((assignedEmployeeCount / projects.length) * 10) / 10
    : 0;

  return (
    <div className={`app page-${activePage}`}>
      <img className="watermark" src={logoMark} alt="" aria-hidden="true" />
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">EMS</div>
          <div>
            <p className="brand-title">Employee Management System</p>
            <p className="brand-sub">Company Console</p>
          </div>
        </div>
        <nav className="nav">
          <button
            type="button"
            className={activePage === "dashboard" ? "active" : ""}
            onClick={() => setActivePage("dashboard")}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={activePage === "admin" ? "active" : ""}
            onClick={() => setActivePage("admin")}
          >
            Admin
          </button>
          <button
            type="button"
            className={activePage === "employees" ? "active" : ""}
            onClick={() => setActivePage("employees")}
          >
            Employees
          </button>
          <button
            type="button"
            className={activePage === "techleads" ? "active" : ""}
            onClick={() => setActivePage("techleads")}
          >
            Tech Leads
          </button>
          <button
            type="button"
            className={activePage === "projects" ? "active" : ""}
            onClick={() => setActivePage("projects")}
          >
            Projects
          </button>
        </nav>
        <div className="sidebar-card">
          <h4>System Status</h4>
          <p>All services operating within EMS </p>
          <button className="ghost">View reports</button>
        </div>
      </aside>

      <main className="content">
        {activePage === "dashboard" ? (
          <>
            <header className="topbar">
              <div>
                <p className="eyebrow">Welcome back</p>
                <h1>Employee Management System Dashboard</h1>
                <p className="subtitle">
                  Executive overview of people, projects, and delivery health.
                </p>
              </div>
              <div className="actions">
                <button
                  className="primary"
                  type="button"
                  onClick={() => setReportOpen(true)}
                >
                  New report
                </button>
                <button className="ghost" type="button">
                  Export
                </button>
              </div>
            </header>

            {reportOpen ? (
              <form className="report-form" onSubmit={handleReportSubmit}>
                <div className="panel-head compact">
                  <div>
                    <p className="eyebrow">New report</p>
                    <h3>Project status update</h3>
                    <p>Write a short status update for tech leads.</p>
                  </div>
                </div>
                <div className="grid form-grid">
                  <div className="field">
                    <label htmlFor="report-project">Project</label>
                    <input
                      id="report-project"
                      name="project"
                      type="text"
                      value={reportForm.project}
                      onChange={handleReportChange}
                      placeholder="Project name"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="report-status">Status</label>
                    <input
                      id="report-status"
                      name="status"
                      type="text"
                      value={reportForm.status}
                      onChange={handleReportChange}
                      placeholder="On track / At risk / Blocked"
                      required
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="report-notes">Notes</label>
                  <textarea
                    id="report-notes"
                    name="notes"
                    rows="3"
                    value={reportForm.notes}
                    onChange={handleReportChange}
                    placeholder="Write the latest update"
                    required
                  />
                </div>
                {reportError ? <p className="form-error">{reportError}</p> : null}
                <div className="form-actions">
                  <button className="primary" type="submit">
                    Submit report
                  </button>
                  <button
                    className="ghost"
                    type="button"
                    onClick={() => setReportOpen(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : null}
            <section className="grid stats">
              <article className="stat">
                <p>Total employees</p>
                <h3>{employees.length}</h3>
                <span>Assigned: {assignedEmployeeCount}</span>
              </article>
              <article className="stat">
                <p>Employees per project</p>
                <h3>{employeesPerProject}</h3>
                <span>Avg staffing</span>
              </article>
              <article className="stat">
                <p>Delivery health</p>
                <h3>{deliveryHealth}%</h3>
                <span>
                  {deliveryHealth >= 75
                    ? "On track"
                    : deliveryHealth >= 50
                      ? "At risk"
                      : "Critical"}
                </span>
              </article>
              <article className="stat">
                <p>Total projects</p>
                <h3>{projects.length}</h3>
                <span>Active portfolio</span>
              </article>
            </section>
          </>
        ) : null}

        {activePage === "admin" ? (
          <section className="panel admin-panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Admin page</p>
                <h2>Admin Control Center</h2>
                <p>Full control over employees, tech leads, and projects.</p>
              </div>
              {adminAuthed ? (
                <button className="ghost" onClick={handleAdminLogout}>
                  Sign out
                </button>
              ) : (
                <span className="chip">Login required</span>
              )}
            </div>
            {adminAuthed ? (
              <>
                <section className="grid stats admin-stats">
                  <article className="stat">
                    <p>Total employees</p>
                    <h3>{employees.length}</h3>
                    <span>Active: {employees.filter((emp) => emp.active).length}</span>
                  </article>
                  <article className="stat">
                    <p>Probation</p>
                    <h3>
                      {employees.filter((emp) => emp.status === "Probation").length}
                    </h3>
                    <span>Completed: {employees.filter((emp) => emp.status === "Completed").length}</span>
                  </article>
                  <article className="stat">
                    <p>Total projects</p>
                    <h3>{projects.length}</h3>
                    <span>
                      Assigned leads:{" "}
                      {projects.filter((project) => project.assignedLeadId).length}
                    </span>
                  </article>
                  <article className="stat">
                    <p>Tech leads</p>
                    <h3>{techLeads.length}</h3>
                    <span>
                      Coverage:{" "}
                      {Math.round(
                        (projects.filter((project) => project.assignedLeadId).length /
                          Math.max(projects.length, 1)) *
                          100,
                      )}
                      %
                    </span>
                  </article>
                </section>

                <div className="admin-grid">
                  <div className="admin-card">
                    <div className="panel-head compact">
                      <div>
                        <p className="eyebrow">Employees</p>
                        <h3>Manage employees</h3>
                        <p>Add, edit, deactivate, or import via CSV.</p>
                      </div>
                      <button className="primary" type="submit" form="employee-form">
                        {editingEmployeeId ? "Update" : "Add"}
                      </button>
                    </div>
                    <form
                      id="employee-form"
                      className="admin-form"
                      onSubmit={handleCreateEmployeeSubmit}
                    >
                      <div className="grid form-grid">
                        <div className="field">
                          <label htmlFor="new-employee-id">Employee ID</label>
                          <input
                            id="new-employee-id"
                            name="employeeId"
                            type="text"
                            placeholder="aits12"
                            value={createEmployeeForm.employeeId}
                            onChange={handleCreateEmployeeChange}
                            disabled={Boolean(editingEmployeeId)}
                            required
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="new-employee-name">Name</label>
                          <input
                            id="new-employee-name"
                            name="name"
                            type="text"
                            placeholder="Full name"
                            value={createEmployeeForm.name}
                            onChange={handleCreateEmployeeChange}
                            required
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="new-employee-email">Email</label>
                          <input
                            id="new-employee-email"
                            name="email"
                            type="email"
                            placeholder="Thiru@Ems.in"
                            value={createEmployeeForm.email}
                            onChange={handleCreateEmployeeChange}
                            required
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="new-employee-status">Status</label>
                          <select
                            id="new-employee-status"
                            name="status"
                            value={createEmployeeForm.status}
                            onChange={handleCreateEmployeeChange}
                          >
                            <option value="Probation">Probation</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                        <div className="field">
                          <label htmlFor="new-employee-skills">Skills</label>
                          <input
                            id="new-employee-skills"
                            name="skills"
                            type="text"
                            placeholder="React, Node, QA"
                            value={createEmployeeForm.skills}
                            onChange={handleCreateEmployeeChange}
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="new-employee-password">Password</label>
                          <input
                            id="new-employee-password"
                            name="password"
                            type="password"
                            placeholder="Thiru1234"
                            value={createEmployeeForm.password}
                            onChange={handleCreateEmployeeChange}
                            required={!editingEmployeeId}
                          />
                        </div>
                      </div>
                      <div className="form-actions">
                        <label className="checkbox">
                          <input
                            type="checkbox"
                            name="active"
                            checked={createEmployeeForm.active}
                            onChange={(event) =>
                              setCreateEmployeeForm((prev) => ({
                                ...prev,
                                active: event.target.checked,
                              }))
                            }
                          />
                          Active
                        </label>
                        <div className="inline-actions">
                          {editingEmployeeId ? (
                            <button
                              className="ghost"
                              type="button"
                              onClick={() => {
                                setEditingEmployeeId(null);
                                setCreateEmployeeForm({
                                  employeeId: "",
                                  name: "",
                                  email: "",
                                  status: "Probation",
                                  skills: "",
                                  password: "",
                                  active: true,
                                });
                                setCreateEmployeeError("");
                              }}
                            >
                              Cancel edit
                            </button>
                          ) : null}
                        </div>
                      </div>
                      {createEmployeeError ? (
                        <p className="form-error">{createEmployeeError}</p>
                      ) : null}
                    </form>
                    <div className="csv-upload">
                      <label className="field">
                        <span>Upload CSV (ID, Name, Email, Status, Skills)</span>
                        <input type="file" accept=".csv" onChange={handleEmployeeCsvUpload} />
                      </label>
                      {csvError ? <p className="form-error">{csvError}</p> : null}
                      {csvMessage ? <p className="hint">{csvMessage}</p> : null}
                    </div>
                  </div>

                  <div className="admin-card">
                    <div className="panel-head compact">
                      <div>
                        <p className="eyebrow">Employee directory</p>
                        <h3>All employees</h3>
                        <p>Activate, edit, or remove employee records.</p>
                      </div>
                    </div>
                    {loadingEmployees ? (
                      <p className="hint">Loading employees from the server...</p>
                    ) : null}
                    {employeeApiError ? (
                      <p className="form-error">{employeeApiError}</p>
                    ) : null}
                    <div className="admin-table">
                      <div className="row head admin-employees">
                        <span>ID</span>
                        <span>Name</span>
                        <span>Email</span>
                        <span>Status</span>
                        <span>Active</span>
                        <span>Skills</span>
                        <span>Actions</span>
                      </div>
                      {employees.map((emp) => (
                        <div className="row admin-employees" key={emp.employeeId}>
                          <span>{emp.employeeId}</span>
                          <span>{emp.name}</span>
                          <span>{emp.email}</span>
                          <span>
                            <span className={`chip ${emp.status === "Probation" ? "warn" : ""}`}>
                              {emp.status}
                            </span>
                          </span>
                          <span>{emp.active ? "Active" : "Inactive"}</span>
                          <span>{(emp.skills || []).join(", ") || "—"}</span>
                          <span className="inline-actions">
                            <button
                              className="ghost"
                              type="button"
                              onClick={() => handleEmployeeEdit(emp)}
                            >
                              Edit
                            </button>
                            <button
                              className="ghost"
                              type="button"
                              onClick={() => handleEmployeeToggleActive(emp.employeeId)}
                            >
                              {emp.active ? "Deactivate" : "Activate"}
                            </button>
                            <button
                              className="danger"
                              type="button"
                              onClick={() => handleEmployeeDelete(emp.employeeId)}
                            >
                              Delete
                            </button>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="admin-grid">
                  <div className="admin-card">
                    <div className="panel-head compact">
                      <div>
                        <p className="eyebrow">Tech leads</p>
                        <h3>Manage tech leads</h3>
                        <p>Add tech leads and track their coverage.</p>
                      </div>
                      <button className="primary" type="submit" form="lead-form">
                        Add lead
                      </button>
                    </div>
                    <form
                      id="lead-form"
                      className="admin-form"
                      onSubmit={handleTechLeadAdminSubmit}
                    >
                      <div className="grid form-grid">
                        <div className="field">
                          <label htmlFor="lead-name">Name</label>
                          <input
                            id="lead-name"
                            name="name"
                            type="text"
                            value={techLeadAdminForm.name}
                            onChange={handleTechLeadAdminChange}
                            required
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="lead-email">Email</label>
                          <input
                            id="lead-email"
                            name="email"
                            type="email"
                            value={techLeadAdminForm.email}
                            onChange={handleTechLeadAdminChange}
                            required
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="lead-squad">Squad</label>
                          <input
                            id="lead-squad"
                            name="squad"
                            type="text"
                            value={techLeadAdminForm.squad}
                            onChange={handleTechLeadAdminChange}
                            required
                          />
                        </div>
                      </div>
                      {techLeadAdminError ? (
                        <p className="form-error">{techLeadAdminError}</p>
                      ) : null}
                    </form>
                    <div className="admin-table">
                      <div className="row head admin-leads">
                        <span>Lead</span>
                        <span>Email</span>
                        <span>Squad</span>
                        <span>Projects</span>
                      </div>
                      {techLeads.map((lead) => (
                        <div className="row admin-leads" key={lead.id}>
                          <span>{lead.name}</span>
                          <span>{lead.email}</span>
                          <span>{lead.squad}</span>
                          <span>
                            {
                              projects.filter(
                                (project) => project.assignedLeadId === lead.id,
                              ).length
                            }
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="admin-card">
                    <div className="panel-head compact">
                      <div>
                        <p className="eyebrow">Projects</p>
                        <h3>Assignments and teams</h3>
                        <p>Assign leads and see who is working on each project.</p>
                      </div>
                    </div>
                    <div className="admin-table">
                      <div className="row head admin-projects">
                        <span>Project</span>
                        <span>Lead</span>
                        <span>Employees</span>
                        <span>Working now</span>
                      </div>
                      {projects.map((project) => (
                        <div className="row admin-projects" key={project.id}>
                          <span>{project.name}</span>
                          <span>
                            <select
                              value={project.assignedLeadId}
                              onChange={(event) =>
                                handleProjectLeadAssign(
                                  project.id,
                                  event.target.value,
                                )
                              }
                            >
                              <option value="">Unassigned</option>
                              {techLeads.map((lead) => (
                                <option value={lead.id} key={lead.id}>
                                  {lead.name}
                                </option>
                              ))}
                            </select>
                          </span>
                          <span>
                            {project.assignedEmployeeIds.length
                              ? project.assignedEmployeeIds
                                  .map((id) => getEmployeeById(id)?.name || id)
                                  .join(", ")
                              : "—"}
                          </span>
                          <span>
                            {employees
                              .filter((emp) => emp.activeProjectId === project.id)
                              .map((emp) => emp.name)
                              .join(", ") || "—"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="admin-card">
                  <div className="panel-head compact">
                    <div>
                      <p className="eyebrow">Work logs</p>
                      <h3>All work logs</h3>
                      <p>Track time entries across projects.</p>
                    </div>
                  </div>
                  <div className="admin-table">
                    <div className="row head admin-logs">
                      <span>Employee</span>
                      <span>Project</span>
                      <span>Duration</span>
                      <span>Started</span>
                      <span>Ended</span>
                    </div>
                    {workLogs.length === 0 ? (
                      <div className="row admin-logs">
                        <span>No work logs yet.</span>
                        <span>—</span>
                        <span>—</span>
                        <span>—</span>
                        <span>—</span>
                      </div>
                    ) : (
                      workLogs.map((log) => (
                        <div className="row admin-logs" key={log.id}>
                          <span>{getEmployeeById(log.employeeId)?.name || log.employeeId}</span>
                          <span>{getProjectById(log.projectId)?.name || "Unassigned"}</span>
                          <span>{formatHours(log.minutes)}</span>
                          <span>{formatTimestamp(log.startedAt)}</span>
                          <span>{formatTimestamp(log.endedAt)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </>
            ) : (
              <form className="admin-login" onSubmit={handleAdminSubmit}>
                <div className="field">
                  <label htmlFor="admin-email">Email</label>
                  <input
                    id="admin-email"
                    name="email"
                    type="email"
                    placeholder="admin@gmail.com"
                    value={adminForm.email}
                    onChange={handleAdminChange}
                    autoComplete="username"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="admin-password">Password</label>
                  <input
                    id="admin-password"
                    name="password"
                    type="password"
                    placeholder="admin"
                    value={adminForm.password}
                    onChange={handleAdminChange}
                    autoComplete="current-password"
                    required
                  />
                </div>
                {adminError ? <p className="form-error">{adminError}</p> : null}
                <div className="form-actions">
                  <button className="primary" type="submit">
                    Login
                  </button>
                  <p className="hint">Use admin@gmail.com / admin</p>
                </div>
              </form>
            )}
          </section>
        ) : null}

                {activePage === "employees" ? (
          <section className="panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Employee page</p>
                <h2>People Pulse</h2>
                <p>Highlights from team growth, engagement, and capacity.</p>
              </div>
              {employeeAccessGranted ? (
                <button className="ghost">View directory</button>
              ) : (
                <span className="chip">Login required</span>
              )}
            </div>
            {employeeAccessGranted ? (
              <>
                {employeeError ? (
                  <p className="form-error">{employeeError}</p>
                ) : null}
                <div className="grid cards">
                  {activeEmployeeIds.map((employeeId) => {
                    const emp = getEmployeeById(employeeId);
                    if (!emp) return null;
                    const selectedProjectId = employeeProjectSelections[employeeId];
                    const selectedProject = selectedProjectId
                      ? getProjectById(selectedProjectId)
                      : null;
                    const matchInfo = selectedProject
                      ? getSkillMatch(selectedProject, emp)
                      : null;
                    const employeeApplications = applications.filter(
                      (app) => app.employeeId === employeeId,
                    );
                    return (
                      <article
                        className={`card highlight ${
                          currentEmployeeId === employeeId ? "active" : ""
                        }`}
                        key={employeeId}
                      >
                        <h4>Employee Profile</h4>
                        <p>
                          {emp.name} ({emp.employeeId})
                        </p>
                        <div className="card-foot">
                          Status: {emp.status} � {emp.active ? "Active" : "Inactive"}
                        </div>
                        <div className="card-foot">
                          Assignment: {emp.assignmentStatus || "Available"}
                        </div>
                        <div className="card-foot">
                          Skills: {(emp.skills || []).join(", ") || "�"}
                        </div>
                        <div className="card-foot">
                          Assigned:{" "}
                          {emp.activeProjectId
                            ? getProjectById(emp.activeProjectId)?.name
                            : "Unassigned"}
                        </div>
                        <div className="field">
                          <label htmlFor={`project-${employeeId}`}>Project</label>
                          <select
                            id={`project-${employeeId}`}
                            value={employeeProjectSelections[employeeId] || ""}
                            onChange={(event) =>
                              handleEmployeeProjectSelect(
                                employeeId,
                                event.target.value,
                              )
                            }
                          >
                            <option value="">Select a project</option>
                            {projects.map((project) => (
                              <option value={project.id} key={project.id}>
                                {project.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        {selectedProject ? (
                          <div className="card-foot">
                            Match: {matchInfo?.matchPercent}% � Missing:{" "}
                            {matchInfo?.missingSkills?.length
                              ? matchInfo.missingSkills.join(", ")
                              : "None"}
                          </div>
                        ) : null}
                        <div className="work-actions">
                          <button
                            className="ghost"
                            type="button"
                            onClick={() => handleEmployeeApplyProject(employeeId)}
                          >
                            Apply for project
                          </button>
                          <button
                            className="primary"
                            type="button"
                            onClick={() => handleStartWork(employeeId)}
                            disabled={
                              Boolean(emp.activeStartAt) ||
                              !(employeeProjectSelections[employeeId] || emp.activeProjectId)
                            }
                          >
                            Start work
                          </button>
                          <button
                            className="ghost"
                            type="button"
                            onClick={() => handleStopWork(employeeId)}
                            disabled={!emp.activeStartAt}
                          >
                            Stop work
                          </button>
                          <button
                            className="ghost"
                            type="button"
                            onClick={() => handleEmployeeLogout(employeeId)}
                          >
                            Sign out
                          </button>
                        </div>

                        <div className="list">
                          <div>
                            <h4>Applications</h4>
                            <p>Pending / Accepted / Rejected</p>
                          </div>
                          <span className="chip">
                            {employeeApplications.length}
                          </span>
                        </div>
                        {employeeApplications.length ? (
                          <div className="admin-table">
                            <div className="row head admin-logs">
                              <span>Project</span>
                              <span>Status</span>
                              <span>Match</span>
                              <span>Missing</span>
                              <span>Applied</span>
                            </div>
                            {employeeApplications.map((app) => (
                              <div className="row admin-logs" key={app.id}>
                                <span>
                                  {getProjectById(app.projectId)?.name || "�"}
                                </span>
                                <span>{app.status}</span>
                                <span>{app.matchPercent ?? 0}%</span>
                                <span>
                                  {app.missingSkills?.length
                                    ? app.missingSkills.join(", ")
                                    : "None"}
                                </span>
                                <span>{formatTimestamp(app.appliedAt)}</span>
                              </div>
                            ))}
                          </div>
                        ) : null}

                        <div className="admin-form">
                          <div className="panel-head compact">
                            <div>
                              <p className="eyebrow">Daily work log</p>
                              <h4>Add work log</h4>
                            </div>
                          </div>
                          <div className="grid form-grid">
                            <div className="field">
                              <label htmlFor={`daily-date-${employeeId}`}>Date</label>
                              <input
                                id={`daily-date-${employeeId}`}
                                type="date"
                                value={dailyWorkForm[employeeId]?.date || ""}
                                onChange={(event) =>
                                  handleDailyWorkChange(
                                    employeeId,
                                    "date",
                                    event.target.value,
                                  )
                                }
                              />
                            </div>
                            <div className="field">
                              <label htmlFor={`daily-hours-${employeeId}`}>
                                Hours worked
                              </label>
                              <input
                                id={`daily-hours-${employeeId}`}
                                type="number"
                                min="0"
                                step="0.5"
                                value={dailyWorkForm[employeeId]?.hours || ""}
                                onChange={(event) =>
                                  handleDailyWorkChange(
                                    employeeId,
                                    "hours",
                                    event.target.value,
                                  )
                                }
                              />
                            </div>
                          </div>
                          <button
                            className="primary"
                            type="button"
                            onClick={() => handleDailyWorkSubmit(employeeId)}
                          >
                            Add work log
                          </button>
                        </div>

                        {dailyWorkLogs.filter(
                          (log) => log.employeeId === employeeId,
                        ).length ? (
                          <div className="admin-table">
                            <div className="row head admin-logs">
                              <span>Date</span>
                              <span>Project</span>
                              <span>Hours</span>
                              <span>Status</span>
                              <span>Notes</span>
                            </div>
                            {dailyWorkLogs
                              .filter((log) => log.employeeId === employeeId)
                              .map((log) => (
                                <div className="row admin-logs" key={log.id}>
                                  <span>{log.date}</span>
                                  <span>
                                    {getProjectById(log.projectId)?.name || "�"}
                                  </span>
                                  <span>{log.hours}h</span>
                                  <span>{emp.assignmentStatus || "Available"}</span>
                                  <span>Daily entry</span>
                                </div>
                              ))}
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                  <article className="card">
                    <h4>Explore Tech Leads</h4>
                    <p>All tech leads and their squads.</p>
                    <div className="admin-table">
                      <div className="row head admin-leads">
                        <span>Lead</span>
                        <span>Email</span>
                        <span>Squad</span>
                        <span>Projects</span>
                      </div>
                      {techLeads.map((lead) => (
                        <div className="row admin-leads" key={lead.id}>
                          <span>{lead.name}</span>
                          <span>{lead.email}</span>
                          <span>{lead.squad}</span>
                          <span>
                            {
                              projects.filter(
                                (project) => project.assignedLeadId === lead.id,
                              ).length
                            }
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                  <article className="card">
                    <h4>Explore Projects</h4>
                    <p>See all projects, teams, and required skills.</p>
                    <div className="admin-table">
                      <div className="row head admin-projects">
                        <span>Project</span>
                        <span>Lead</span>
                        <span>Skills</span>
                        <span>Team</span>
                      </div>
                      {projects.map((project) => (
                        <div className="row admin-projects" key={project.id}>
                          <span>{project.name}</span>
                          <span>
                            {getTechLeadById(project.assignedLeadId)?.name || "�"}
                          </span>
                          <span>
                            {(project.requiredSkills || []).join(", ") || "�"}
                          </span>
                          <span>
                            {project.assignedEmployeeIds.length
                              ? project.assignedEmployeeIds
                                  .map((id) => getEmployeeById(id)?.name || id)
                                  .join(", ")
                              : "�"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                  <article className="card">
                    <h4>Engineering</h4>
                    <p>58 team members across 6 squads.</p>
                    <div className="card-foot">Capacity: 82%</div>
                  </article>
                  <article className="card">
                    <h4>Product</h4>
                    <p>18 team members focused on roadmap delivery.</p>
                    <div className="card-foot">Capacity: 76%</div>
                  </article>
                  <article className="card">
                    <h4>Design</h4>
                    <p>12 designers aligned to 3 initiatives.</p>
                    <div className="card-foot">Capacity: 90%</div>
                  </article>
                </div>
              </>
            ) : (
              <div className="locked">
                <p>Employees can sign in with any email, ID, and password.</p>
                <form className="admin-login" onSubmit={handleEmployeeSubmit}>
                  <div className="form-actions">
                    <p className="hint">
                      Log in each employee to run multiple sessions at once.
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="employee-email">Employee Email</label>
                    <input
                      id="employee-email"
                      name="email"
                      type="email"
                      placeholder="Thirumal@ems.in"
                      value={employeeForm.email}
                      onChange={handleEmployeeChange}
                      autoComplete="username"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="employee-id">Employee ID</label>
                    <input
                      id="employee-id"
                      name="employeeId"
                      type="text"
                      placeholder="EM001"
                      value={employeeForm.employeeId}
                      onChange={handleEmployeeChange}
                      autoComplete="username"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="employee-password">Password</label>
                    <input
                      id="employee-password"
                      name="password"
                      type="password"
                      placeholder="Thirumal1234"
                      value={employeeForm.password}
                      onChange={handleEmployeeChange}
                      autoComplete="current-password"
                      required
                    />
                  </div>
                  {employeeError ? (
                    <p className="form-error">{employeeError}</p>
                  ) : null}
                  <div className="form-actions">
                    <button className="primary" type="submit">
                      Login
                    </button>
                    <p className="hint">Any credentials are accepted.</p>
                  </div>
                </form>
                <div className="form-actions">
                  <button
                    className="ghost"
                    onClick={() =>
                      setEmployeeForm({ employeeId: "", email: "", password: "" })
                    }
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </section>
        ) : null}{activePage === "techleads" ? (
          <section className="panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Tech leads page</p>
                <h2>Tech Lead Command</h2>
                <p>Create projects, manage team requests, and track delivery.</p>
              </div>
              {techLeadAuthed ? (
                <button className="ghost" onClick={handleTechLeadLogout}>
                  Sign out
                </button>
              ) : (
                <span className="chip">Login required</span>
              )}
            </div>
            {techLeadAuthed ? (
              <>
                <section className="grid stats admin-stats">
                  <article className="stat">
                    <p>Their projects</p>
                    <h3>
                      {
                        projects.filter(
                          (project) => project.assignedLeadId === currentLead?.id,
                        ).length
                      }
                    </h3>
                    <span>Delivery ownership</span>
                  </article>
                  <article className="stat">
                    <p>Their team</p>
                    <h3>
                      {projects
                        .filter(
                          (project) =>
                            project.assignedLeadId === currentLead?.id,
                        )
                        .reduce(
                          (sum, project) =>
                            sum + project.assignedEmployeeIds.length,
                          0,
                        )}
                    </h3>
                    <span>Assigned members</span>
                  </article>
                  <article className="stat">
                    <p>Pending applications</p>
                    <h3>
                      {
                        applications.filter((app) => {
                          const project = getProjectById(app.projectId);
                          return (
                            app.status === "Applied" &&
                            project?.assignedLeadId === currentLead?.id
                          );
                        }).length
                      }
                    </h3>
                    <span>Awaiting decisions</span>
                  </article>
                  <article className="stat">
                    <p>Team work hours</p>
                    <h3>
                      {formatHours(
                        workLogs.reduce((sum, log) => {
                          const project = getProjectById(log.projectId);
                          if (project?.assignedLeadId === currentLead?.id) {
                            return sum + (log.minutes || 0);
                          }
                          return sum;
                        }, 0),
                      )}
                    </h3>
                    <span>Logged time</span>
                  </article>
                </section>

                <div className="admin-card">
                  <div className="panel-head compact">
                    <div>
                      <p className="eyebrow">Create projects</p>
                      <h3>New project setup</h3>
                      <p>Define skills, team size, deadline, and status.</p>
                    </div>
                    <button
                      className="primary"
                      type="submit"
                      form="techlead-project-form"
                    >
                      Create project
                    </button>
                  </div>
                  <form
                    id="techlead-project-form"
                    className="admin-form"
                    onSubmit={handleTechLeadProjectSubmit}
                  >
                    <div className="grid form-grid">
                      <div className="field">
                        <label htmlFor="tl-project-name">Name</label>
                        <input
                          id="tl-project-name"
                          name="name"
                          type="text"
                          value={techLeadProjectForm.name}
                          onChange={handleTechLeadProjectChange}
                          required
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="tl-project-status">Status</label>
                        <select
                          id="tl-project-status"
                          name="status"
                          value={techLeadProjectForm.status}
                          onChange={handleTechLeadProjectChange}
                        >
                          <option value="Open">Open</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="tl-project-team">Team size</label>
                        <input
                          id="tl-project-team"
                          name="teamSize"
                          type="number"
                          min="1"
                          value={techLeadProjectForm.teamSize}
                          onChange={handleTechLeadProjectChange}
                          required
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="tl-project-deadline">Deadline</label>
                        <input
                          id="tl-project-deadline"
                          name="deadline"
                          type="date"
                          value={techLeadProjectForm.deadline}
                          onChange={handleTechLeadProjectChange}
                          required
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="tl-project-skills">Required skills</label>
                        <input
                          id="tl-project-skills"
                          name="requiredSkills"
                          type="text"
                          placeholder="Python, React"
                          value={techLeadProjectForm.requiredSkills}
                          onChange={handleTechLeadProjectChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="field">
                      <label htmlFor="tl-project-description">Description</label>
                      <textarea
                        id="tl-project-description"
                        name="description"
                        rows="3"
                        value={techLeadProjectForm.description}
                        onChange={handleTechLeadProjectChange}
                        required
                      />
                    </div>
                    {techLeadProjectError ? (
                      <p className="form-error">{techLeadProjectError}</p>
                    ) : null}
                  </form>
                </div>

                <div className="admin-card">
                  <div className="panel-head compact">
                    <div>
                      <p className="eyebrow">Manage team</p>
                      <h3>Applications</h3>
                      <p>Accept or reject incoming applications.</p>
                    </div>
                  </div>
                  <div className="admin-table">
                    <div className="row head admin-logs">
                      <span>Employee</span>
                      <span>Project</span>
                      <span>Skills</span>
                      <span>Status</span>
                      <span>Actions</span>
                    </div>
                    {applications.filter((app) => {
                      const project = getProjectById(app.projectId);
                      return project?.assignedLeadId === currentLead?.id;
                    }).length === 0 ? (
                      <div className="row admin-logs">
                        <span>No applications yet.</span>
                        <span>--</span>
                        <span>--</span>
                        <span>--</span>
                        <span>--</span>
                      </div>
                    ) : (
                      applications
                        .filter((app) => {
                          const project = getProjectById(app.projectId);
                          return project?.assignedLeadId === currentLead?.id;
                        })
                        .map((app) => {
                          const employee = getEmployeeById(app.employeeId);
                          return (
                            <div className="row admin-logs" key={app.id}>
                              <span>{employee?.name || app.employeeId}</span>
                              <span>
                                {getProjectById(app.projectId)?.name || "--"}
                              </span>
                              <span>
                                {(employee?.skills || []).join(", ") || "--"}
                              </span>
                              <span>{app.status}</span>
                              <span className="inline-actions">
                                <button
                                  className="reply ok"
                                  type="button"
                                  onClick={() =>
                                    handleApplicationDecision(app.id, "Accepted")
                                  }
                                >
                                  Accept
                                </button>
                                <button
                                  className="reply urgent"
                                  type="button"
                                  onClick={() =>
                                    handleApplicationDecision(app.id, "Rejected")
                                  }
                                >
                                  Reject
                                </button>
                              </span>
                            </div>
                          );
                        })
                    )}
                  </div>
                </div>

                <div className="admin-card">
                  <div className="panel-head compact">
                    <div>
                      <p className="eyebrow">Track work</p>
                      <h3>Team activity</h3>
                      <p>Work logs for your projects and team members.</p>
                    </div>
                  </div>
                  <div className="admin-table">
                    <div className="row head admin-logs">
                      <span>Employee</span>
                      <span>Project</span>
                      <span>Hours</span>
                      <span>Latest start</span>
                      <span>Latest end</span>
                    </div>
                    {workLogs.filter((log) => {
                      const project = getProjectById(log.projectId);
                      return project?.assignedLeadId === currentLead?.id;
                    }).length === 0 ? (
                      <div className="row admin-logs">
                        <span>No work logs yet.</span>
                        <span>--</span>
                        <span>--</span>
                        <span>--</span>
                        <span>--</span>
                      </div>
                    ) : (
                      workLogs
                        .filter((log) => {
                          const project = getProjectById(log.projectId);
                          return project?.assignedLeadId === currentLead?.id;
                        })
                        .map((log) => (
                          <div className="row admin-logs" key={log.id}>
                            <span>
                              {getEmployeeById(log.employeeId)?.name || log.employeeId}
                            </span>
                            <span>{getProjectById(log.projectId)?.name || "--"}</span>
                            <span>{formatHours(log.minutes)}</span>
                            <span>{formatTimestamp(log.startedAt)}</span>
                            <span>{formatTimestamp(log.endedAt)}</span>
                          </div>
                        ))
                    )}
                  </div>
                </div>
              </>
            ) : (
              <form className="admin-login" onSubmit={handleTechLeadSubmit}>
                <div className="field">
                  <label htmlFor="techlead-email">Email</label>
                  <input
                    id="techlead-email"
                    name="email"
                    type="email"
                    placeholder="Thirumal@ems.in"
                    value={techLeadForm.email}
                    onChange={handleTechLeadChange}
                    autoComplete="username"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="techlead-password">Password</label>
                  <input
                    id="techlead-password"
                    name="password"
                    type="password"
                    placeholder="Thirumal1234"
                    value={techLeadForm.password}
                    onChange={handleTechLeadChange}
                    autoComplete="current-password"
                    required
                  />
                </div>
                {techLeadError ? (
                  <p className="form-error">{techLeadError}</p>
                ) : null}
                <div className="form-actions">
                  <button className="primary" type="submit">
                    Login
                  </button>
                  <p className="hint">
                    Use Thirumal@ems.in / Thirumal1234 or Sathya@ems.in /
                    Sathya1234
                  </p>
                </div>
              </form>
            )}
          </section>
        ) : null}{activePage === "projects" ? (
          <section className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Projects page</p>
              <h2>Project Portfolio</h2>
              <p>Active initiatives with milestones and delivery signals.</p>
            </div>
            <button className="ghost" type="button" onClick={resetProjectForm}>
              New project
            </button>
          </div>
          <form className="project-form" onSubmit={handleProjectSubmit}>
            <div className="grid form-grid">
              <div className="field">
                <label htmlFor="project-name">Project name</label>
                <input
                  id="project-name"
                  name="name"
                  type="text"
                  value={projectForm.name}
                  onChange={handleProjectChange}
                  placeholder="Project name"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="project-owner">Owner</label>
                <input
                  id="project-owner"
                  name="owner"
                  type="text"
                  value={projectForm.owner}
                  onChange={handleProjectChange}
                  placeholder="Owner name"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="project-phase">Phase</label>
                <input
                  id="project-phase"
                  name="phase"
                  type="text"
                  value={projectForm.phase}
                  onChange={handleProjectChange}
                  placeholder="Build / Design / Launch"
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="project-description">Description</label>
              <textarea
                id="project-description"
                name="description"
                rows="3"
                value={projectForm.description}
                onChange={handleProjectChange}
                placeholder="Short description"
                required
              />
            </div>
            {projectError ? <p className="form-error">{projectError}</p> : null}
            <div className="form-actions">
              <button className="primary" type="submit">
                {editingProjectId ? "Update project" : "Add project"}
              </button>
              {editingProjectId ? (
                <button className="ghost" type="button" onClick={resetProjectForm}>
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>

          <div className="grid projects">
            {projects.map((project) => (
              <article className="project" key={project.id}>
                <div>
                  <h4>{project.name}</h4>
                  <p>{project.description}</p>
                </div>
                <div className="project-meta">
                  <span>Owner: {project.owner}</span>
                  <span>Phase: {project.phase}</span>
                </div>
                <div className="project-actions">
                  <button
                    className="ghost"
                    type="button"
                    onClick={() => handleProjectEdit(project)}
                  >
                    Edit
                  </button>
                  <button
                    className="danger"
                    type="button"
                    onClick={() => handleProjectDelete(project.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}

export default App;















