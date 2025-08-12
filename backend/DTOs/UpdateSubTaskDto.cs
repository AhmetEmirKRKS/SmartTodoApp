namespace backend.DTOs;

public class UpdateSubTaskDto
{
    public int Id { get; set; }
    public string Title { get; set; } = null!;
    public bool IsCompleted { get; set; }
}
