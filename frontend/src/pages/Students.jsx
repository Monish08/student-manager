import { useEffect, useState, useCallback } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Users,
  Loader2,
} from 'lucide-react';

import { studentApi } from '../api/students';
import { getErrorMessage } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { announceGamification } from '../utils/announceGamification';

import GradePill from '../components/GradePill';
import StudentFormModal from '../components/StudentFormModal';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';

export default function Students() {
  const { isTeacher} = useAuth();
  const toast = useToast();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchStudents = useCallback(async () => {
    setLoading(true);

    try {
      const res = await studentApi.getAll({
        search: search || undefined,
        grade: gradeFilter || undefined,
        page,
        limit: 10,
      });

      setStudents(res.data.students);
      setPages(res.data.pages);
      setTotal(res.data.total);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [search, gradeFilter, page]);

  useEffect(() => {
    const timer = setTimeout(fetchStudents, 300);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  const openAddForm = () => {
    setEditingStudent(null);
    setFormOpen(true);
  };

  const openEditForm = (student) => {
    setEditingStudent(student);
    setFormOpen(true);
  };

  const handleFormSubmit = async (values) => {
    try {
      if (editingStudent) {
        const res = await studentApi.update(
          editingStudent._id,
          values
        );

        toast.success('Student updated');

        announceGamification(
          res.data.gamification,
          toast
        );

      } else {
        const res = await studentApi.create(values);

        toast.success('Student added');

        announceGamification(
          res.data.gamification,
          toast
        );

        
      }

      setFormOpen(false);
      fetchStudents();
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);

    try {
      const res = await studentApi.remove(
        deleteTarget._id
      );

      toast.success('Student removed');

      

      setDeleteTarget(null);

      fetchStudents();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };
  const updateUserFromGamification =
  useCallback((gamification) => {
    if (!gamification) return;

    setUser((prev) => {
      if (!prev) return prev;

      const updated = {
        ...prev,
        xp:
          (prev.xp || 0) +
          (gamification.xpGained || 0),
      };

      localStorage.setItem(
        'user',
        JSON.stringify(updated)
      );

      return updated;
    });
  }, []);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold">
            Students
          </h1>

          <p className="text-sm text-parchment-200/60 mt-0.5">
            {total} records 
          </p>
        </div>

        {isTeacher && (
          <button
            onClick={openAddForm}
            className="btn-primary"
          >
            <Plus size={16} />
            Add Student
          </button>
        )}
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-4 gap-4 mb-5">
        <div className="panel p-4">
          <p className="text-xs text-parchment-200/50">
            Students
          </p>

          <p className="text-2xl font-bold text-gold-400">
            {total}
          </p>
        </div>

        <div className="panel p-4">
          <p className="text-xs text-parchment-200/50">
            Current Page
          </p>

          <p className="text-2xl font-bold">
            {page}
          </p>
        </div>

        <div className="panel p-4">
          <p className="text-xs text-parchment-200/50">
            Total Pages
          </p>

          <p className="text-2xl font-bold">
            {pages}
          </p>
        </div>

        <div className="panel p-4">
          <p className="text-xs text-parchment-200/50">
            Access
          </p>

          <p className="text-lg font-bold text-sage-400">
            {isTeacher ? 'Teacher' : 'Student'}
          </p>
        </div>
      </div>

      {/* Filters */}

      <div className="panel p-4 mb-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-parchment-200/40"
          />

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="input-field pl-9"
          />
        </div>

        <select
          value={gradeFilter}
          onChange={(e) => {
            setGradeFilter(e.target.value);
            setPage(1);
          }}
          className="input-field w-auto"
        >
          <option value="">
            All Grades
          </option>

          {['A', 'B', 'C', 'D', 'F'].map((g) => (
            <option key={g} value={g}>
              Grade {g}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}

      <div className="panel overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2
              size={22}
              className="animate-spin"
            />
          </div>
        ) : students.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Users
              size={40}
              className="text-gold-400/40 mb-3"
            />

            <p>No students found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead>
                <tr className="border-b border-ink-700 text-left text-xs uppercase tracking-wide text-parchment-200/50">
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Grade</th>
                  <th className="px-5 py-3">Points</th>
                  <th className="px-5 py-3">XP</th>
                  <th className="px-5 py-3">Level</th>
                  <th className="px-5 py-3">Badges</th>

                  {isTeacher && (
                    <th className="px-5 py-3 text-right">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>

              <tbody>
                {students.map((s) => (
                  <tr
                    key={s._id}
                    className="border-b border-ink-800 hover:bg-ink-800/50"
                  >
                    <td className="px-5 py-3">
                      {s.name}
                    </td>

                    <td className="px-5 py-3">
                      {s.email}
                    </td>

                    <td className="px-5 py-3">
                      <GradePill grade={s.grade} />
                    </td>

                    <td className="px-5 py-3 text-blue-400 font-semibold">
                      {s.points}
                    </td>

                    <td className="px-5 py-3 text-gold-400 font-semibold">
                      {s.xp}
                    </td>

                    <td className="px-5 py-3">
                      <span className="px-2 py-1 rounded-lg bg-gold-500/10 text-gold-400 text-xs font-semibold">
                        Lv.{s.level}
                      </span>
                    </td>

                    <td className="px-5 py-3">
                      {s.badges?.length || 0}
                    </td>

                    {isTeacher && (
                      <td className="px-5 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() =>
                              openEditForm(s)
                            }
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            onClick={() =>
                              setDeleteTarget(s)
                            }
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

      <StudentFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingStudent}
      />

      <ConfirmDeleteModal
        open={!!deleteTarget}
        studentName={deleteTarget?.name}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        deleting={deleting}
      />
    </div>
  );
}