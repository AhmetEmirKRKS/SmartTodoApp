using backend.DTOs;
using backend.Entities;
using backend.Interfaces;
using backend.Data;
using Microsoft.EntityFrameworkCore;
using BCrypt.Net;

namespace backend.Services;

public class UserService : IUserService
{
    private readonly AppDbContext _context;

    public UserService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<User?> RegisterAsync(RegisterUserDto dto)
    {
        if (dto.Password != dto.ConfirmPassword)
            return null;

        if (await _context.Users.AnyAsync(u => u.Username == dto.Username))
            return null;

        var user = new User
        {
            Username = dto.Username,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return user;
    }

    public async Task<User?> LoginAsync(LoginUserDto dto)
    {
        var user = await _context.Users.SingleOrDefaultAsync(u => u.Username == dto.Username);
        if (user == null)
            return null;

        bool verified = BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash);
        if (!verified)
            return null;

        return user;
    }

    public Task LogoutAsync(int userId)
    {
        return Task.CompletedTask;
    }
}
