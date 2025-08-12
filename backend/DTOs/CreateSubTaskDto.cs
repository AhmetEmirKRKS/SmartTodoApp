namespace backend.DTOs;

public class CreateSubTaskDto
{
    public string Title { get; set; } = null!;
    public int TodoId { get; set; }
}
