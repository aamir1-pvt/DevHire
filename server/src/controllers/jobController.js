
export const getAllJobs = (req, res) => {
    res.json({
        message: "All jobs fetched successfully",
        jobs: []
    });
};

export const createJob = (req, res) => {
    res.json({
        message: "Job created successfully",
        job: req.body
    });
};

export const updateJob = (req, res) => {
    res.json({
        message: `Job ${req.params.id} updated successfully`,
        updatedData: req.body
    });
};

export const deleteJob = (req, res) => {
    res.json({
        message: `Job ${req.params.id} deleted successfully`
    });
};
