using backend.DTOs;
using backend.Entities;
using backend.Interfaces;
using backend.Data;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace backend.Services
{
    public class TodoService : ITodoService
    {
        private readonly AppDbContext _context;

        public TodoService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Todo> CreateAsync(CreateTodoDto dto)
        {
            var todo = new Todo
            {
                Title = dto.Title,
                Description = dto.Description,
                Deadline = dto.Deadline,
                UserId = dto.UserId,
                Priority = dto.Priority, 
                IsCompleted = false,
                IsDeleted = false
            };

            _context.Todos.Add(todo);
            await _context.SaveChangesAsync();

            return todo;
        }

        public async Task<Todo?> GetByIdAsync(int id)
        {
            return await _context.Todos.FirstOrDefaultAsync(t => t.Id == id && !t.IsDeleted);
        }

        public async Task<IEnumerable<Todo>> GetAllByUserIdAsync(int userId)
        {
            return await _context.Todos
                .Where(t => t.UserId == userId && !t.IsDeleted)
                .ToListAsync();
        }

        public async Task<Todo?> UpdateAsync(UpdateTodoDto dto)
        {
            var todo = await _context.Todos.FirstOrDefaultAsync(t => t.Id == dto.Id && !t.IsDeleted);
            if (todo == null)
                return null;

            todo.Title = dto.Title;
            todo.Description = dto.Description;
            todo.Deadline = dto.Deadline;
            todo.IsCompleted = dto.IsCompleted;
            todo.Priority = dto.Priority; 

            await _context.SaveChangesAsync();
            return todo;
        }

        public async Task<bool> SoftDeleteAsync(int id)
        {
            var todo = await _context.Todos.FirstOrDefaultAsync(t => t.Id == id && !t.IsDeleted);
            if (todo == null)
                return false;

            todo.IsDeleted = true;
            await _context.SaveChangesAsync();
            return true;
        }
    }
}