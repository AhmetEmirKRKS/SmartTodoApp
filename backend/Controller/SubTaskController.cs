using backend.DTOs;
using backend.Entities;
using backend.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System.Collections.Generic;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SubTaskController : ControllerBase
{
    private readonly ISubTaskService _subTaskService;

    public SubTaskController(ISubTaskService subTaskService)
    {
        _subTaskService = subTaskService;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateSubTaskDto dto)
    {
        var subTask = await _subTaskService.CreateAsync(dto);
        return Ok(subTask);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var subTask = await _subTaskService.GetByIdAsync(id);
        if (subTask == null)
            return NotFound();

        return Ok(subTask);
    }

    [HttpGet("todo/{todoId}")]
    public async Task<IActionResult> GetAllByTodoId(int todoId)
    {
        var subTasks = await _subTaskService.GetAllByTodoIdAsync(todoId);
        return Ok(subTasks);
    }

    [HttpPut]
    public async Task<IActionResult> Update([FromBody] UpdateSubTaskDto dto)
    {
        var subTask = await _subTaskService.UpdateAsync(dto);
        if (subTask == null)
            return NotFound();

        return Ok(subTask);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var success = await _subTaskService.DeleteAsync(id);
        if (!success)
            return NotFound();

        return Ok("SubTask deleted");
    }
}
