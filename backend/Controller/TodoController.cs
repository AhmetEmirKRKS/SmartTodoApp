using backend.DTOs;
using backend.Entities;
using backend.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System.Collections.Generic;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodoController : ControllerBase
{
    private readonly ITodoService _todoService;

    public TodoController(ITodoService todoService)
    {
        _todoService = todoService;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody]CreateTodoDto dto)
    {
        var todo = await _todoService.CreateAsync(dto);
        return Ok(todo);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var todo = await _todoService.GetByIdAsync(id);
        if (todo == null)
            return NotFound();

        return Ok(todo);
    }

    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetAllByUser(int userId)
    {
        var todos = await _todoService.GetAllByUserIdAsync(userId);
        return Ok(todos);
    }

    [HttpPut]
    public async Task<IActionResult> Update(UpdateTodoDto dto)
    {
        var todo = await _todoService.UpdateAsync(dto);
        if (todo == null)
            return NotFound();

        return Ok(todo);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> SoftDelete(int id)
    {
        var success = await _todoService.SoftDeleteAsync(id);
        if (!success)
            return NotFound();

        return Ok("Todo soft deleted");
    }
}
